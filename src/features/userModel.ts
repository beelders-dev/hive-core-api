import mongoose from "mongoose";
import validate from "validate.js";
import { getNextSequence } from "../utils/counter";

const { Schema } = mongoose;

const constraints = {
  name: () => {
    const namePattern = /^[a-zA-Z\s'-]+$/;
    return {
      presence: { allowEmpty: false },
      type: "string",
      format: {
        pattern: namePattern,
        flags: "i",
      },
    };
  },
  role: () => ({
    presence: { allowEmpty: false },
    inclusion: {
      within: ["Admin", "Editor"],
      message: "^Role must be either 'admin' or 'editor'.",
    },
  }),
  email: () => ({
    presence: { allowEmpty: false },
    email: true,
  }),
  phone: () => {
    const phoneNumPattern = /^\+?[0-9]{10,15}$/;
    return {
      presence: { allowEmpty: false },
      format: {
        pattern: phoneNumPattern,
        flags: "i",
      },
    };
  },
  // password: () => {
  //   const pwPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  //   return {
  //     presence: { allowEmpty: false },
  //     format: {
  //       pattern: pwPattern,
  //       flags: "i",
  //     },
  //     length: {
  //       minimum: 8,
  //     },
  //   };
  // },
};

const addressSchema = new mongoose.Schema(
  {
    street: {
      type: String,
      required: true,
      trim: true,
    },
    province: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      minlength: 2,
    },
    brgy: {
      type: String,
      required: false,
    },
    postal: {
      type: String,
      required: true,
      match: /^[0-9]{4,6}$/,
    },
    country: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const userSchema = new Schema({
  userId: String,
  name: {
    first: {
      type: String,
      required: true,
      validate: {
        validator: (name: string): boolean =>
          !validate.single(name, constraints.name),
        message: (props: { value: string }) =>
          `${props.value} is not a valid first name.`,
      },
    },
    last: {
      type: String,
      required: true,
      validate: {
        validator: (name: string) => !validate.single(name, constraints.name),
        message: (props: { value: string }) =>
          `${props.value} is not a valid last name.`,
      },
    },
  },
  role: {
    type: String,
    enum: ["Admin", "Editor"],
    required: true,
    validate: {
      validator: (role: string) => !validate.single(role, constraints.role),
      message: (props: { value: string }) => `Invalid role: ${props.value}`,
    },
  },
  email: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: (email: string) => !validate.single(email, constraints.email),
      message: (props: { value: string }) =>
        `${props.value} is not a valid email address.`,
    },
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    validate: {
      validator: (phone: string) => !validate.single(phone, constraints.phone),
      message: (props: { value: string }) => `Must be a valid phone number.`,
    },
  },
  // password: {
  //   type: String,
  //   required: true,
  //   validate: {
  //     validator: (pw: string) => !validate.single(pw, constraints.password),
  //     message: (props: { value: string }) =>
  //       `Password should be at least 8 characters long.`,
  //   },
  // },
  address: {
    type: addressSchema,
    required: true,
  },
});

userSchema.pre("save", async function (next) {
  if (!this.userId) {
    const nextSeq = await getNextSequence("employeeId");
    this.userId = `EMP${String(nextSeq).padStart(4, "0")}`;
  }
  next();
});

export const UserModel = mongoose.model("user", userSchema);
