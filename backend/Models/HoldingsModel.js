import { model } from "mongoose";
import HoldingSchema from "../Schema/HoldingSchema.js";

const HoldingsModel = new model("holding",HoldingSchema);

export default HoldingsModel;