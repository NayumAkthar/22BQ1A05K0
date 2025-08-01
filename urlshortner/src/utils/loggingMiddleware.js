// src/utils/loggingMiddleware.js
class Logger {
  constructor() {
    this.logs = [];
  }

  log(action, data) {
    const timestamp = new Date().toISOString();
    const logEntry = { timestamp, action, data };
    this.logs.push(logEntry);
    // In a real app, you might send this to a logging service
    console.log(`[Logger] ${timestamp} - ${action}:`, data);
  }

  getLogs() {
    return this.logs;
  }
}

const logger = new Logger();

export const logAction = (action, data) => {
  logger.log(action, data);
};

export const getLogHistory = () => {
  return logger.getLogs();
};