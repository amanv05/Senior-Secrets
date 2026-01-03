import mongoose from "mongoose";

const storySchema = new mongoose.Schema({
    authorName: { type: String, required: true },
    jobRole: { type: String, required: true },
    company: { type: String, required: true },
    batch: { type: Number, required: true },
    originalStory: { type: String, required: true },

    //ai generated content 
    structuredStory: String,
    techStack: [String],
    courses: [String],
    topAdvice: String,
    difficulty: Number,
    
    createdAt: { type: Date, default: Date.now }, 
});

export const storyModel = mongoose.model("story", storySchema);