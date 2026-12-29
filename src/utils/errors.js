/**
 * @file App defined errors.
 */

/**
 * Generic app error handler extending base Error.
 */
export class AppError extends Error {
  constructor(message) {
    super(message);

    Error.captureStackTrace(this, this.constructor);
    this.name = this.constructor.name;
  }
}

/**
 * Error for invalid path.
 */
export class InvalidPathError extends AppError {
  constructor(path) {
    super('Invalid path');
    this.data = { path };
  }
}
