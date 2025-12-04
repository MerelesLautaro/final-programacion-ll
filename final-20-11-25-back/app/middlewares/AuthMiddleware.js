import { TokenService } from "../services/auth/token-service.js";
import { InvalidCredentials } from "../exception/invalidCredentials.js";

export const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    throw new InvalidCredentials("Token requerido");
  }

  const token = header.split(" ")[1];

  const payload = TokenService.verifyToken(token);

  req.user = payload;

  next();
};