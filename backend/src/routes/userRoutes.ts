import { Router } from "express";
const userRouter = Router();

import { createStory } from "../controllers/userController.js";

userRouter.post("/story", createStory);

export default userRouter;