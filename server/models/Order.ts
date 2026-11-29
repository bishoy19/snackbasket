import {
  DataTypes,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type Model,
  type ModelStatic,
  type Sequelize,
} from 'sequelize';
import type { ShippingAddress } from '@/types/domain';

export interface OrderModel
  extends Model<
    InferAttributes<OrderModel>,
    InferCreationAttributes<OrderModel>
  > {
  id: CreationOptional<string>;
  userId: number;
  idempotencyKey: string;
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  status: CreationOptional<string>;
  shippingAddress: ShippingAddress;
  createdAt: CreationOptional<Date>;
}

export function defineOrderModel(
  sequelize: Sequelize,
): ModelStatic<OrderModel> {
  return sequelize.define<OrderModel>('Order', {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    idempotencyKey: {
      type: DataTypes.UUID,
      unique: true,
      allowNull: false,
    },
    subtotalCents: DataTypes.INTEGER.UNSIGNED,
    shippingCents: DataTypes.INTEGER.UNSIGNED,
    totalCents: DataTypes.INTEGER.UNSIGNED,
    status: {
      type: DataTypes.STRING(30),
      defaultValue: 'placed',
    },
    shippingAddress: {
      type: DataTypes.JSON,
      allowNull: false,
    },
    createdAt: DataTypes.DATE,
  });
}
