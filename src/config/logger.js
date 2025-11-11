// src/config/logger.js

import morgan from "morgan";

export const logger = (format = process.env.LOG_LEVEL || "dev") => morgan(format);
