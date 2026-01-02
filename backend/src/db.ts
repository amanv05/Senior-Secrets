import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

const DBConnect = async () => {
    await mongoose.connect(process.env.DBUrl as string);
    console.log("Database Connected");
}
export default DBConnect;