import winston from "winston";
import { env } from "../config/env.js";

export const logger = winston.createLogger({
    level: env.LOG_LEVEL,
    format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp(),
        winston.format.printf(({ timestamp, level, message }) => {
            return `[${level}] ${timestamp}: ${message}`;
        })
    ),
    transports: [
        new winston.transports.Console()
    ]
});