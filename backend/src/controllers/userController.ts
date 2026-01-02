import { type Request, type Response } from "express";
import { storyModel } from "../models/userStory.js";


export const createStory = async (req: Request, res: Response) => {
    try{
    const { authorName, jobRole, Courses, structuredStory, batch, company } = req.body;

    const storyCreated = await storyModel.create({
        authorName, 
        jobRole, 
        Courses, 
        structuredStory, 
        batch, 
        company,
    });

    if (storyCreated){
        return res.status(201).json({
            message: "Story created successfully",
        });
    } else {
        return res.status(400).json({
            message: "Story not created",
        });
    }
} catch (e) {
    console.error("error while creating story", e);
    return res.status(500).json({
        message: "Internal server error",
    })
}
}