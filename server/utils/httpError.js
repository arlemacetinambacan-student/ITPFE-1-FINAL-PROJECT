/**
 * Custom HTTP error class that carries an HTTP status code and optional cause.
 */
export class HttpError extends Error {
  constructor(status, message, options) {
    super(message, options);
    this.name = "HttpError";
    this.status = status;
  }
}
