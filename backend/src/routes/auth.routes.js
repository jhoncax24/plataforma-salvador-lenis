import { Router } from "express";
import { login, register, solicitarCodigo, verificarCodigo, cambiarPasswordFinal } from "../controllers/auth.controller.js";
import { body } from "express-validator";
import { validateRequest } from "../utils/validators.js";
import { authenticateToken, requireRole } from "../middlewares/auth.middleware.js";
import { createRateLimiter } from "../middlewares/rateLimit.middleware.js";

const router = Router();

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: "Demasiados intentos de inicio de sesión. Espera unos minutos."
});

const recoveryLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 8,
  message: "Demasiados intentos de recuperación. Espera unos minutos."
});

router.post(
  "/login",
  loginLimiter,
  body('username').isString().notEmpty(),
  body('password').isString().notEmpty(),
  validateRequest,
  login
);

// Solo un administrador autenticado puede registrar nuevos usuarios
router.post("/register", authenticateToken, requireRole("admin"), register);

// Rutas de recuperación de contraseña con límite de intentos
router.post("/recovery/solicitar", recoveryLimiter, solicitarCodigo);
router.post("/recovery/verificar", recoveryLimiter, verificarCodigo);
router.post("/recovery/cambiar", recoveryLimiter, cambiarPasswordFinal);

export default router;
