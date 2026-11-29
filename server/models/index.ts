import type { ModelStatic, Sequelize } from 'sequelize';
import { createSequelizeConnection, isDbConfigured } from './connection.ts';
import { defineContactModel, type ContactModel } from './Contact.ts';
import { defineOrderModel, type OrderModel } from './Order.ts';
import { defineOrderItemModel, type OrderItemModel } from './OrderItem.ts';
import { defineProductModel, type ProductModel } from './Product.ts';
import { defineUserModel, type UserModel } from './User.ts';

export interface DatabaseContext {
  sequelize: Sequelize;
  Product: ModelStatic<ProductModel>;
  User: ModelStatic<UserModel>;
  Order: ModelStatic<OrderModel>;
  OrderItem: ModelStatic<OrderItemModel>;
  Contact: ModelStatic<ContactModel>;
}

const globalCache = globalThis as typeof globalThis & {
  __snackbasketDb?: DatabaseContext;
};

export { isDbConfigured };

/**
 * Returns the cached Sequelize instance and model registry, configuring all
 * model associations centrally on initialization.
 */
export function getDb(): DatabaseContext {
  if (globalCache.__snackbasketDb) {
    return globalCache.__snackbasketDb;
  }

  const sequelize = createSequelizeConnection();
  const Product = defineProductModel(sequelize);
  const User = defineUserModel(sequelize);
  const Order = defineOrderModel(sequelize);
  const OrderItem = defineOrderItemModel(sequelize);
  const Contact = defineContactModel(sequelize);

  User.hasMany(Order, { foreignKey: 'userId' });
  Order.belongsTo(User, { foreignKey: 'userId' });
  Order.hasMany(OrderItem, { as: 'items', foreignKey: 'orderId' });
  OrderItem.belongsTo(Order, { foreignKey: 'orderId' });

  const db: DatabaseContext = {
    sequelize,
    Product,
    User,
    Order,
    OrderItem,
    Contact,
  };

  globalCache.__snackbasketDb = db;
  return db;
}
