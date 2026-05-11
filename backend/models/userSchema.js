import { model, Schema } from "mongoose";

const UserSchema = new Schema(
  {
    name: { type: String, required: true },

    role: {
      type: String,
      required: true,
      enum: ["admin", "driver", "user"]
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

const User = model("User", UserSchema);

export default User;