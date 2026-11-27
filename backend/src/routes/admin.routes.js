import { Router } from "express";
import { 
  getMatriculasPendientes, 
  aprobarMatricula, 
  rechazarMatricula 
} from "../controllers/admin.controller.js";
import { authenticateToken, requireRole } from "../middlewares/auth.middleware.js";

const router = Router();

// Todas las rutas de administración requieren JWT válido y rol admin
router.use(authenticateToken, requireRole("admin"));

// Endpoint para obtener matrículas pendientes y rechazadas
router.get("/matriculas/pendientes", getMatriculasPendientes);

// Endpoint para aprobar matrícula
router.put("/matriculas/aprobar/:idMatricula", aprobarMatricula);

// Endpoint para rechazar/devolver matrícula
router.put("/matriculas/rechazar/:idMatricula", rechazarMatricula);

export default router;