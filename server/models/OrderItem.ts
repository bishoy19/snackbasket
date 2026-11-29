import {
  DataTypes,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type Model,
  type ModelStatic,
  type Sequelize,
} from 'sequelize';

export interface OrderItemModel
  extends Model<
    InferAttributes<OrderItemModel>,
    InferCreationAttributes<OrderItemModel>
  > {
  id: CreationOptional<number>;
  orderId: string;
  productId: number;
  name: string;
  priceCents: number;
  quantity: number;
}

export function defineOrderItemModel(
  sequelize: Sequelize,
): ModelStatic<OrderItemModel> {
  return sequelize.define<OrderItemModel>('OrderItem', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    orderId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    productId: DataTypes.INTEGER,
    name: DataTypes.STRING(160),
    priceCents: DataTypes.INTEGER.UNSIGNED,
    quantity: DataTypes.INTEGER.UNSIGNED,
  });
}
