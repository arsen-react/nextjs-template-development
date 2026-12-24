import "server-only";

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, request: string) {
    super(`${request} failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
  }
}
