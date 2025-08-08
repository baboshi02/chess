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

export class InvalidBodyError extends BaseApiError {
  constructor(message: string = "Invalid Body Error") {
    super(400, message);
  }
}
export class GameNotFoundError extends BaseApiError {
  constructor() {
    const message = "The requested game was not found.";
    super(404, message);
  }
}

export class GameOverError extends BaseApiError {
  constructor() {
    const message = "The game is over";
    super(400, message);
  }
}
export class UserNotFound extends BaseApiError {
  constructor() {
    const message = "User not found";
    super(404, message);
  }
}

export class NotUserTurn extends BaseApiError {
  constructor() {
    const message = "Not user turn";
    super(400, message);
  }
}

export class UserExistsError extends BaseApiError {
  constructor() {
    const message = "User already exists";
    super(400, message);
  }
}
export class VerificationError extends BaseApiError {
  constructor() {
    const message = "looks like user is not verified";
    super(401, message);
  }
}
