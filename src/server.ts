import { app } from "./app.js";
import { logger } from "./utils/logger.js";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/db.js";

async function startServer(): Promise<void> {
    await connectDatabase();

   app.listen(env.PORT, '0.0.0.0', () => {
    logger.info(`Server listening on port ${env.PORT}`);
});
}

if (env.NODE_ENV !== "test") {
    startServer().catch((error) => {
        logger.error(`Failed to start server: ${error instanceof Error ? error.message : String(error)}`);
        process.exit(1);
    });
}
