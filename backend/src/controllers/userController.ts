import { type Request, type Response } from "express";
import { storyModel } from "../models/userStory.js";
import aiSummary from "../services/aiSummary.js";


export const createStory = async (req: Request, res: Response) => {
    try{
    const { authorName, jobRole, originalStory, batch, company } = req.body;

    const response = await aiSummary(originalStory);

    if(!response) {
        return res.status(400).json({
            message: "error while creating summary",
        })
    }

    const storyCreated = await storyModel.create({
        authorName, 
        jobRole, 
        originalStory,
        batch, 
        company,
        structuredStory: response.structuredStory,
        courses: response.courses,
        techStack: response.techStack,
        topAdvice: response.topAdvice,
        difficulty: response.difficulty,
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