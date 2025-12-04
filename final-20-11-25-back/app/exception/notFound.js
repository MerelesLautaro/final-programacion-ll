export class NotFound extends Error {
  constructor() {
    super("Resource Not Found");
    this.name = "NotFound";
    this.status = 404;
  }
}
