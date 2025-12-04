import { AuthService } from "../../services/auth/auth-service.js";

export const AuthController = {
  async register(req, res, next) {
    try {
      const token = await AuthService.register(req.body);

      return res.status(201).json({ token: token });
    } catch (err) {
      next(err);
    }
  },

  async login(req, res, next) {
    try {
      const token = await AuthService.login(req.body);

      return res.status(200).json({ token: token });
    } catch (err) {
      next(err);
    }
  }
}