import { model } from "mongoose";
import UserSchema from "../Schema/UserSchema.js";

const UsersModel = new model("User",UserSchema);

export default UsersModel;