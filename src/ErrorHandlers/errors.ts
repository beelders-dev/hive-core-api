
import { log } from "console";
import mongoose from "mongoose";

export const clientErrorHandler = (err: any) => {

  log(err);

  if (err.code === 11000) {
    const key = Object.keys(err.keyValue);
    const val = Object.values(err.keyValue);

    return {
      status: 400,
      msg: `${key} ${val} already exists.`,
    };
  }

  if (err.name === `ValidationError`) {
    const msg = Object.values(err.errors).map((e: any) => e.message);
    return {
      status: 400,
      msg: msg,
    };
  }

  if (err instanceof mongoose.Error.CastError && err.kind === "ObjectId") {
    return {
      status: 400,
      msg: `Invalid ID format.`,
    };
  }

  return {
    status: 500,
    msg: `Internal Server Error.`,
  };
};
