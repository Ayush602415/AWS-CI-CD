import "dotenv/config";

function readRequiredEnv(name: string): string {
    const value = process.env[name]?.trim();

    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }

    return value;
}

function readPort(name: string): number {
    const value = readRequiredEnv(name);
    const port = Number(value);

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error(`Environment variable ${name} must be a valid port number`);
    }

    return port;
}

export const env = Object.freeze({
    NODE_ENV: readRequiredEnv("NODE_ENV"),
    PORT: readPort("PORT"),
    MONGO_URI: readRequiredEnv("MONGO_URI"),
    LOG_LEVEL: readRequiredEnv("LOG_LEVEL")
});
