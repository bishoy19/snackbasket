import { formatOrderDate, money } from '@/helpers/catalog/catalog.schema';
import type { OrderRecord } from '@/types/domain';

export function OrderCard({ order }: { order: OrderRecord }) {
  return (
    <article className="order-card my-[25px] rounded-[5px] border border-line bg-white p-[25px]">
      <small className="text-[10px] text-muted">
        {formatOrderDate(order.createdAt)} · {order.status}
      </small>
      <h3 className="my-4 text-[20px] font-medium leading-[1.4]">
        Order {order.id.slice(0, 8)}
      </h3>
      {order.items.map((item) => (
        <p
          key={item.id}
          className="my-2.5 flex justify-between text-[12px] text-muted"
        >
          <span>
            {item.quantity} × {item.name}
          </span>
          <b className="text-ink">{money(item.quantity * item.priceCents)}</b>
        </p>
      ))}
      <p className="summary-total my-5 flex justify-between gap-[15px] border-t border-line pt-[18px] text-[15px] text-ink">
        <span>Total</span>
        <b>{money(order.totalCents)}</b>
      </p>
      <small className="text-[10px] text-muted">
        Demo only. No payment or shipping.
      </small>
    </article>
  );
}
