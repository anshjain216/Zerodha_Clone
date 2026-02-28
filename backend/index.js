import express from "express";
import dotenv from "dotenv";
dotenv.config();
import mongoose from 'mongoose';
import { setServers } from "node:dns/promises";
import HoldingsModel from "./Models/HoldingsModel.js";
import PositionsModel from "./Models/PositionsModel.js";
import UsersModel from "./Models/UsersModel.js";
import cors from "cors";
import bodyParser from "body-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


setServers(["1.1.1.1", "8.8.8.8"]);
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log('Connected TO DB'));
const app = express();
app.use(express.json());   
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(bodyParser.json());
app.listen(PORT, () => {
    console.log("App listing to port 3000");
});

app.get("/allHoldings",async(req ,res)=>{
    const holdings = await HoldingsModel.find({});
    res.json(holdings);
})

app.get("/allPositions",async(req ,res)=>{
    const Positions = await PositionsModel.find({});
    res.json(Positions);
})

app.post("/signup", async(req,res)=>{
    try{
        let {Username,Email,Password} = req.body;
        let user = await UsersModel.findOne({email:Email});
        if(user){
            return res.status(400).send("User already exists!");
        }
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(Password, salt);
        const newuser = new UsersModel({
            username: Username,
            email:Email,
            password: hashPassword
        });
        let result= await newuser.save();

        const token = jwt.sign({id: result._id }, process.env.TOKEN_KEY, {expiresIn: 3 * 24 * 60 * 60});
        res.status(200).json({token,id:result._id});
    }catch(err){
        console.log(err);
        res.status(404).send("Server error!")
    }
    

})

app.post("/login", async(req,res)=>{
    try{
        let {Email,Password} = req.body;
        let user = await UsersModel.findOne({email:Email});
        if(!user){
            return res.status(400).send("User does not exist!");
        }
        const isMatch = await bcrypt.compare(Password,user.password);
        if(!isMatch){
            return res.status(400).send("Invalid Credentials!");
        }
        const token = jwt.sign({id: user._id }, process.env.TOKEN_KEY, {expiresIn: 3 * 24 * 60 * 60});
        res.status(200).json({token,id:user._id});
    }catch(err){
        console.log(err);
        res.status(404).send("Server error!")
    }
    

})

// app.get("/addholdings", async (req, res) => {
//     const temp = [{
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },]
//     temp.forEach((item) => {
//         const newholding = new PositionsModel({
//             product:item.product,
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.day,
//             day: item.day,
//             isLoss: item.isLoss
//         });
//         newholding.save();
//     })
//     res.send("done positions");

// })
