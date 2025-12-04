export class EmailAlreadyExist extends Error {
  constructor(message = 'El correo electrónico ya está registrado') {
    super(message);
    this.name = 'EmailAlreadyExist';
    this.status = 400;
  }
}
