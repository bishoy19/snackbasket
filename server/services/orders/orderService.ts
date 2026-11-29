import { calculateTotals } from '@/helpers/catalog/catalog.schema';
import { checkoutSchema } from '@/helpers/orders/orders.schema';
import { getDb } from '@/server/models';
import { AppError } from '@/server/utils/errors';

interface LineSnapshot {
  productId: number;
  name: string;
  priceCents: number;
  quantity: number;
}

export async function listUserOrders(userId: number) {
  const db = getDb();
  return db.Order.findAll({
    where: { userId },
    include: [{ model: db.OrderItem, as: 'items' }],
    order: [['createdAt', 'DESC']],
  });
}

export async function createTransactionalOrder(
  userId: number,
  payload: unknown,
) {
  const input = checkoutSchema.parse(payload);
  const db = getDb();

  const order = await db.sequelize.transaction(async (transaction) => {
    const prior = await db.Order.findOne({
      where: { idempotencyKey: input.idempotencyKey },
      transaction,
    });

    if (prior) {
      if (prior.userId !== userId) {
        throw new AppError('Invalid checkout request', 409);
      }
      return prior;
    }

    const lines: LineSnapshot[] = [];
    const sortedItems = [...input.items].sort(
      (a, b) => a.productId - b.productId,
    );

    for (const item of sortedItems) {
      const product = await db.Product.findByPk(item.productId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (!product || product.stock < item.quantity) {
        throw new AppError(
          'An item is no longer available in the requested quantity. Refresh your basket.',
          409,
        );
      }

      lines.push({
        productId: product.id,
        name: product.name,
        priceCents: product.priceCents,
        quantity: item.quantity,
      });

      await product.decrement('stock', { by: item.quantity, transaction });
    }

    const totals = calculateTotals(lines);
    const createdOrder = await db.Order.create(
      {
        ...totals,
        userId,
        idempotencyKey: input.idempotencyKey,
        shippingAddress: input.address,
      },
      { transaction },
    );

    await db.OrderItem.bulkCreate(
      lines.map((line) => ({
        ...line,
        orderId: createdOrder.id,
      })),
      { transaction },
    );

    return createdOrder;
  });

  return {
    order: {
      id: order.id,
      totalCents: order.totalCents,
      status: order.status,
    },
    notice: 'Demo order only. No payment was taken and no shipment will be made.',
  };
}
