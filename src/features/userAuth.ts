import express, { Request, Response } from "express";
import bcrypt from "bcrypt";
import { UserModel } from "./userModel";
import { Error } from "mongoose";

export const authRouter = express.Router();

authRouter.get("/login", async (req: Request, res: Response) => {
  try {
    const user = await authUser(req.body);

    res.status(200).json({ message: `Login successful!`, user });
  } catch (err: any) {
    res.status(400).json({
      message: err.message || "Authentication failed",
    });
  }
});

const authUser = async (loginPayload: Record<string, string>) => {
  const fetchedUser = await UserModel.findOne({
    email: loginPayload.email,
  }).select("+password");

  if (!fetchedUser) throw new Error("Email not found.");
    
  const isMatch = await bcrypt.compare(
    loginPayload.password,
    fetchedUser.password
  );

  if (!isMatch) throw new Error("Incorrect Password.");
    

  return {
    _id: fetchedUser._id,
    email: fetchedUser.email,
    name: fetchedUser.name,
  };
};
