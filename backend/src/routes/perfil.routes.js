import { Router } from "express";
import { param, body } from "express-validator";
import { validateRequest } from "../utils/validators.js";
import { authenticateToken, requireRole, requireSelfOrAdmin, requireEstudianteAccess } from "../middlewares/auth.middleware.js";
import {
  getAcudienteById,
  getHijosAcudiente,
  updateAcudiente,
  updateAcudientePassword,
  getEstudianteById,
  updateEstudiante,
  updateEstudiantePassword,
  getNotasEstudiante,
  actualizarPerfilDocente
} from "../controllers/perfil.controller.js";

const router = Router();

// Todas las rutas de perfil deben estar protegidas
router.use(authenticateToken);

// ==========================================
// RUTAS DE ACUDIENTE
// ==========================================
router.get("/acudiente/:id", requireRole("acudiente", "admin"), param('id').isInt(), validateRequest, requireSelfOrAdmin("id"), getAcudienteById);
router.get("/acudiente/:id/estudiantes", requireRole("acudiente", "admin"), param('id').isInt(), validateRequest, requireSelfOrAdmin("id"), getHijosAcudiente);
router.put("/acudiente/:id", requireRole("acudiente", "admin"), param('id').isInt(), validateRequest, requireSelfOrAdmin("id"), updateAcudiente);
router.put("/acudiente/:id/password", 
    requireRole("acudiente", "admin"),
    param('id').isInt(), 
    body('actual').isString().notEmpty(),
    body('nueva').isString().isLength({ min: 6 }),
    validateRequest, 
    requireSelfOrAdmin("id"),
    updateAcudientePassword
);

// ==========================================
// RUTAS DE ESTUDIANTE
// ==========================================
router.get("/estudiante/:id", requireRole("estudiante", "admin"), param('id').isInt(), validateRequest, requireSelfOrAdmin("id"), getEstudianteById);

router.get("/estudiante/:id/notas", requireRole("acudiente", "estudiante", "admin"), param('id').isInt(), validateRequest, requireEstudianteAccess("id"), getNotasEstudiante);
router.put("/estudiante/:id", requireRole("acudiente", "admin"), param('id').isInt(), validateRequest, requireEstudianteAccess("id"), updateEstudiante);
router.put("/estudiante/:id/password", 
    requireRole("acudiente", "estudiante", "admin"),
    param('id').isInt(), 
    body('actual').isString().notEmpty(),
    body('nueva').isString().isLength({ min: 6 }),
    validateRequest, 
    requireEstudianteAccess("id"),
    updateEstudiantePassword
);

// ==========================================
// RUTAS DE DOCENTE
// ==========================================
router.put("/docente/:idUsuario", requireRole("docente", "admin"), param('idUsuario').isInt(), validateRequest, requireSelfOrAdmin("idUsuario"), actualizarPerfilDocente);

export default router;