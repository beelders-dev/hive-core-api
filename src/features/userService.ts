import { User } from "../types/User";
import { UserModel } from "./userModel";
import { flatten } from "flat";
import bcrypt from "bcrypt";

export const getAllUsers = async () => {
  const exlcudedFields = ["-password", "-__v"];
  try {
    const result = await UserModel.find().select(exlcudedFields.join(" "));
    return result;
  } catch (err) {
    throw err;
  }
};

export const createUser = async (userData: User) => {
  const saltRounds = 10;
  try {
    // const hashedPassword = await bcrypt.hash(userData.password, saltRounds);

    const data = {
      name: {
        first: userData.name.first,
        last: userData.name.last,
      },
      role: userData.role,
      email: userData.email,
      phone: userData.phone,
      // password: hashedPassword,
      address: {
        street: userData.address.street,
        province: userData.address.province,
        city: userData.address.city,
        state: userData.address.brgy,
        country: userData.address.country,
        postal: userData.address.postal,
      },
    };

    await UserModel.create(data);
  } catch (err: any) {
    throw err;
  }
};

export const updateUser = async (userId: string, userData: User) => {
  const data = flatten(userData) as Record<string, any>;


  try {
    const result = await UserModel.findByIdAndUpdate(
      userId,
      { $set: data },
      { new: true }
    );

    return result;
  } catch (err) {
    throw err;
  }
};

export const deleteUser = async (userId: string) => {
  try {
    const deletedUser = await UserModel.findByIdAndDelete(userId);
    return deletedUser;
  } catch (err) {
    throw err;
  }
};
