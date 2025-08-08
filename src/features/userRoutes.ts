import express from "express";
import {
  handleCreateUser,
  handleDeleteUser,
  handleGetUsers,
  handleUpdateUser,
} from "./userController";

export const userRouter = express.Router();

userRouter.get("/all", handleGetUsers);

userRouter.post("/add", handleCreateUser);

userRouter.put("/:_id", handleUpdateUser);

userRouter.delete("/:_id", handleDeleteUser);
