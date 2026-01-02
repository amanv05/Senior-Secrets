import dotenv from "dotenv";
import express from "express";
import userRouter from "./routes/userRoutes.js";
import DBConnect from "./db.js";

dotenv.config();
DBConnect();
const app = express();

app.use(express.json());
app.use("/api/v1/user", userRouter);


app.listen(process.env.PORT, () => {
    console.log("Server is running");
});