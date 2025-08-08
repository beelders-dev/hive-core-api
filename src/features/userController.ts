import { Request, Response } from "express";
import { createUser, deleteUser, getAllUsers, updateUser } from "./userService";
import { clientErrorHandler } from "../ErrorHandlers/errors";

export const handleGetUsers = async (req: Request, res: Response) => {
  try {
    const result = await getAllUsers();
    res.status(200).json(result);
  } catch (err) {
    res.sendStatus(500);
  }
};

export const handleCreateUser = async (req: Request, res: Response) => {
  try {
    await createUser(req.body);
    res.status(200).json(`User successfully added.`);
  } catch (err) {
    const { status, msg } = clientErrorHandler(err);
   
    
    res.status(status).json(`${status} ${msg}`);
  }
};

export const handleUpdateUser = async (req: Request, res: Response) => {
  const id = req.params._id;
  const userData = req.body;
  try {
    const result = await updateUser(id, userData);

    if (!result) {
      res.status(400).json({ message: "User not found" });
      return;
    }
    res.status(200).json({ message: "User successfully updated." });
  } catch (err) {
    const { status, msg } = clientErrorHandler(err);
    res.status(status).json(msg);
  }
};

export const handleDeleteUser = async (req: Request, res: Response) => {
  const id = req.params._id;

  try {
    const result = await deleteUser(id);

    if (!result) {
      res.status(400).json({ message: "User not found" });
      return;
    }
    res.status(200).json({ message: "User successfully deleted." });
  } catch (err) {
    const { status, msg } = clientErrorHandler(err);
    res.status(status).json(msg);
  }
};
