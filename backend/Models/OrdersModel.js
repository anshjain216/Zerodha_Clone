import { model } from "mongoose";
import OrderSchema from "../Schema/OrderSchema";

const OrdersModel = new model("Order",OrderSchema);

export default OrdersModel;