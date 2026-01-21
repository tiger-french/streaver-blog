export class PostNotFoundError extends Error {
  constructor(message: string = "Post not found") {
    super(message);
    this.name = "PostNotFoundError";
  }
}

export class InvalidPostIdError extends Error {
  constructor(message: string = "Invalid post ID") {
    super(message);
    this.name = "InvalidPostIdError";
  }
}
