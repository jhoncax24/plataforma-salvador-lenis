import { Router } from "express";
import { authenticateToken, requireRole, requireSelfOrAdmin, requireSelfForRoles } from "../middlewares/auth.middleware.js";
import { 
    getPerfilEstudiante, 
    getNotasEstudiante, 
    getHorarioEstudiante,
    getTareasEstudiante, 
    getHistorialAcademico, 
    crearTareaEstudiante, 
    actualizarTareaEstudiante, 
    getFaltasEstudiante, 
    getDetalleMateria, 
    getDetalleAsistencia, 
    entregarTareaEstudiante 
} from "../controllers/estudiantes.controller.js";
import upload from '../middlewares/upload.middleware.js';

const router = Router();

// Todas las rutas de estudiantes requieren autenticación JWT
router.use(authenticateToken);

// ==========================================
// RUTAS DE CONSULTA (GET)
// ==========================================
router.get("/perfil/:idUsuario", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), getPerfilEstudiante);

// Temporalmente permite 'acudiente' mientras se corrige el bug de IDs en vistas de acudiente
router.get("/notas/:idUsuario", requireRole("estudiante", "acudiente", "admin"), requireSelfForRoles(["estudiante"], "idUsuario"), getNotasEstudiante);
router.get("/horario/:idUsuario", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), getHorarioEstudiante);
router.get("/tareas/:idUsuario", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), getTareasEstudiante);
router.get("/historial/:idUsuario", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), getHistorialAcademico);
router.get("/faltas/:idUsuario", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), getFaltasEstudiante);

// Rutas de detalle por materia
router.get("/notas-detalle/:idUsuario/:nombreMateria", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), getDetalleMateria);
router.get("/asistencia-detalle/:idUsuario", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), getDetalleAsistencia);

// ==========================================
// RUTAS DE ACCIÓN (POST, PUT)
// ==========================================
router.post("/tareas/:idUsuario", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), crearTareaEstudiante);
router.put("/tareas/editar/:idTarea", requireRole("estudiante", "admin"), actualizarTareaEstudiante);
router.post("/tareas/:idUsuario/entregar", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), upload.single('archivoPdf'), entregarTareaEstudiante);

export default router;