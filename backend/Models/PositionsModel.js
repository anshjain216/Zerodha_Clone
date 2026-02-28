import { model } from "mongoose";
import PositionSchema from "../Schema/PositionSchema.js";

const PositionsModel = new model("position",PositionSchema);

export default PositionsModel;