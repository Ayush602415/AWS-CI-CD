import mongoose from "mongoose";
import { env } from "./env.js";
import { logger } from "../utils/logger.js";

export async function connectDatabase(): Promise<void> {
    await mongoose.connect(env.MONGO_URI);
    logger.info("Connected to MongoDB");
}

export async function disconnectDatabase(): Promise<void> {
    await mongoose.disconnect();
}
