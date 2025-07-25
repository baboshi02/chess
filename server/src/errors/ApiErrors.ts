export class BaseApiError extends Error {
  statusCode: number;
  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;
  }
}
export class UserAlreadyInGameError extends BaseApiError {
  constructor() {
    const message =
      "You are already active in another game and can only join one game at a time.";
    super(409, message);
  }
}
export class InvalidRequestParameter extends BaseApiError {
  constructor(message: string = "Provide right parameters") {
    super(400, message);
  }
}

export class GameNotFoundError extends BaseApiError {
  constructor() {
    const message = "The requested game was not found.";
    super(404, message);
  }
}
