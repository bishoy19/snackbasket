import {
  DataTypes,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type Model,
  type ModelStatic,
  type Sequelize,
} from 'sequelize';

export interface ProductModel
  extends Model<
    InferAttributes<ProductModel>,
    InferCreationAttributes<ProductModel>
  > {
  id: CreationOptional<number>;
  slug: string;
  name: string;
  category: string | null;
  priceCents: number;
  weight: string | null;
  emoji: string | null;
  color: string | null;
  badge: string | null;
  stock: CreationOptional<number>;
  description: string | null;
}

export function defineProductModel(
  sequelize: Sequelize,
): ModelStatic<ProductModel> {
  return sequelize.define<ProductModel>('Product', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    slug: {
      type: DataTypes.STRING(120),
      unique: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING(160),
      allowNull: false,
    },
    category: DataTypes.STRING(80),
    priceCents: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    weight: DataTypes.STRING(40),
    emoji: DataTypes.STRING(12),
    color: DataTypes.STRING(16),
    badge: DataTypes.STRING(60),
    stock: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    description: DataTypes.TEXT,
  });
}
