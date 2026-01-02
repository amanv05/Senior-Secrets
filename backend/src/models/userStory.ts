import mongoose from "mongoose";

const storySchema = new mongoose.Schema({
    authorName: { type: String, required: true },
    jobRole: { type: String, required: true },
    company: { type: String, required: true },
    batch: { type: Number, required: true },
    structuredStory: {type: String, required: true },
    Courses: String,
    createdAt: { type: Date, default: Date.now }, 
});

export const storyModel = mongoose.model("story", storySchema);