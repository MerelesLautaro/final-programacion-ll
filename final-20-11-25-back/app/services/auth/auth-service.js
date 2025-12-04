import bcrypt from 'bcrypt';
import { EmailAlreadyExist } from '../../exception/emailAlreadyExistException.js';
import { InvalidCredentials } from '../../exception/invalidCredentials.js';
import prisma from '../../config/prisma-client.js';
import { TokenService } from './token-service.js';

export const AuthService = {

  async register(body) {
    const { email, password } = body;

    await this.validateEmailAndPhone(email);

    const hashedPassword = await bcrypt.hash(password, 10);

    const userData  = this.buildUser(body, hashedPassword);

    const createdUser = await prisma.user.create({
      data: userData
    });

    const token = this.buildToken(createdUser);

    return token;
  },

  async login(body) {
    const { email, password } = body;

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      throw new InvalidCredentials();
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      throw new InvalidCredentials();
    }

    return this.buildToken(user);
  },

  async validateEmailAndPhone(email) {
    const emailExists = await prisma.user.findUnique({ where: { email } })
    if (emailExists) {
      throw new EmailAlreadyExist();
    }
  },

  buildUser(body, hashedPassword) {
    const { email } = body;

    return {
      email,
      password: hashedPassword,
    };
  },

  buildToken(user) {
    const payload = {
      id: user.id,
      email: user.email,
    };

    return TokenService.generateToken(payload);
  }

}
