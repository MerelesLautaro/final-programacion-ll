import jwt from 'jsonwebtoken';

export const TokenService = {
  generateToken(payload) {
    const secret = process.env.JWT_SECRET;
    const expiresIn = '1h';

    return jwt.sign(payload, secret, { expiresIn });
  },

  verifyToken(token) {
    try {
      const secret = process.env.JWT_SECRET;
      return jwt.verify(token, secret);
    } catch (err) {
      throw new Error("Token inválido o expirado");
    }
  }
};
