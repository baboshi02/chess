import { Schema, model, Document, RootFilterQuery } from "mongoose";

export interface UserInterface extends Document {
  userName: string;
  password: string;
  email: string;
  createdAt: string;
}
interface ExtendedUserInterface extends UserInterface {
  id: string;
}

const UserSchema = new Schema<UserInterface>({
  userName: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: {
    type: String,
    immutable: true,
    default: Date.now().toLocaleString(),
  },
  email: { type: String, required: true, unique: true },
});

export const UserModel = model<UserInterface>("User", UserSchema);

export const createUser = async (fields: Partial<ExtendedUserInterface>) => {
  return await UserModel.create(fields);
};
export const userExists = async (fields: RootFilterQuery<UserInterface>) => {
  return await UserModel.exists(fields);
};
export const getUser = async (filter: RootFilterQuery<UserInterface>) => {
  const user = await UserModel.findOne(filter);
  return user;
};

export const getUsers = async () => {
  const users = await UserModel.find({});
  return users;
};
export const getUserById = async (id: string) => {
  const user = await UserModel.findById(id);
  return user;
};
