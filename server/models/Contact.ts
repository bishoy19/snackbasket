import {
  DataTypes,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
  type Model,
  type ModelStatic,
  type Sequelize,
} from 'sequelize';

export interface ContactModel
  extends Model<
    InferAttributes<ContactModel>,
    InferCreationAttributes<ContactModel>
  > {
  id: CreationOptional<number>;
  name: string;
  email: string;
  message: string;
}

export function defineContactModel(
  sequelize: Sequelize,
): ModelStatic<ContactModel> {
  return sequelize.define<ContactModel>('Contact', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: DataTypes.STRING(100),
    email: DataTypes.STRING(254),
    message: DataTypes.TEXT,
  });
}
