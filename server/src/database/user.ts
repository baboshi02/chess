import { RootFilterQuery } from "mongoose";
import { UserModel } from "../models/user";
import { UserInterface } from "../interfaces/user";

interface ExtendedUserInterface extends UserInterface {
  id: string;
}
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
