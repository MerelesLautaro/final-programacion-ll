import { Router } from 'express';
import { AuthController } from "../../controllers/auth/auth-controller.js";
import { validateSchema } from "../../middlewares/ValidateSchema.js";
import { registerSchema } from "../../schema/registerSchema.js";
import { loginSchema } from "../../schema/loginSchema.js";

export const authRouter = Router();

authRouter.post('/register', validateSchema(registerSchema), AuthController.register);
authRouter.post('/login',validateSchema(loginSchema), AuthController.login);