export class InvalidCredentials extends Error {
  constructor() {
    super("Credenciales inválidas");
    this.name = "InvalidCredentials";
    this.status = 401;
  }
}
