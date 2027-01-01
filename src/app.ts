import express, { NextFunction, Request, Response } from "express";
import morgan from "morgan";
import { nodeRouter } from "./routes/node.routes.js";
import { logger } from "./utils/logger.js";

export const app = express();

app.use(express.json());
app.use(
    morgan("combined", {
        stream: {
            write(message: string) {
                logger.http(message.trim());
            }
        }
    })
);

app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
});

app.get("/hello", (_req, res) => {
    res.status(200).json({ message: "Hello, World!" });
});

app.use("/api/nodes", nodeRouter);

app.use((_req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    logger.error(error instanceof Error ? error.message : String(error));

    if (error instanceof Error && "name" in error && error.name === "ValidationError") {
        res.status(400).json({ message: error.message });
        return;
    }
    if (error instanceof Error && "name" in error && error.name === "CastError") {
        res.status(400).json({ message: "Invalid node id" });
        return;
    }

    res.status(500).json({ message: "Internal server error" });
});
