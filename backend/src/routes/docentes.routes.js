import { Router } from "express";
import { authenticateToken, requireRole, requireSelfOrAdmin } from "../middlewares/auth.middleware.js";
import {
    getAsignacionesDocente,
    crearTareaDocente,
    getTareasDocente,
    getPlanillaNotas,
    crearActividad,
    actualizarActividad,
    eliminarActividad,
    guardarNotasActividades,
    getResumenCursosDocente,
    getEstudiantesPorCurso,
    getObservacionesEstudiante,
    crearObservacion,
    guardarAsistenciaMasiva,
    getAsistenciaGuardada,
    getResumenAsistenciaCurso,
    actualizarTareaDocente
} from "../controllers/docentes.controller.js";

const router = Router();

// Todas las rutas de docentes requieren autenticación JWT
router.use(authenticateToken);

// ==========================================
// ASIGNACIONES Y CURSOS
// ==========================================
router.get("/asignaciones/:idUsuario", requireRole("docente", "admin"), requireSelfOrAdmin("idUsuario"), getAsignacionesDocente);
router.get("/resumen-cursos/:idUsuario", requireRole("docente", "admin"), requireSelfOrAdmin("idUsuario"), getResumenCursosDocente);

// ==========================================
// TAREAS Y RECORDATORIOS
// ==========================================
router.get("/tareas/:idUsuario", requireRole("docente", "admin"), requireSelfOrAdmin("idUsuario"), getTareasDocente);
router.post("/tareas/:idUsuario", requireRole("docente", "admin"), requireSelfOrAdmin("idUsuario"), crearTareaDocente);
router.put("/tareas/:idTarea", requireRole("docente", "admin"), actualizarTareaDocente);

// ==========================================
// PLANILLA Y CALIFICACIONES
// ==========================================
// Temporalmente permite 'acudiente' mientras NotasVista migra a un endpoint dedicado por estudiante
router.get("/planilla", requireRole("docente", "acudiente", "admin"), getPlanillaNotas);
router.post("/actividades/:idUsuario", requireRole("docente", "admin"), requireSelfOrAdmin("idUsuario"), crearActividad);
router.put("/actividades/:idActividad", requireRole("docente", "admin"), actualizarActividad);
router.delete("/actividades/:idActividad", requireRole("docente", "admin"), eliminarActividad); 
router.post("/notas-masivas", requireRole("docente", "admin"), guardarNotasActividades);

// ==========================================
// OBSERVADOR DEL ALUMNO
// ==========================================
router.get("/estudiantes-curso/:idCurso", requireRole("docente", "admin"), getEstudiantesPorCurso);
router.get("/observaciones/:idEstudiante", requireRole("docente", "admin"), getObservacionesEstudiante);
router.post("/observaciones/:idUsuario", requireRole("docente", "admin"), requireSelfOrAdmin("idUsuario"), crearObservacion);

// ==========================================
// CONTROL DE ASISTENCIA
// ==========================================
router.post("/asistencia/:idUsuario", requireRole("docente", "admin"), requireSelfOrAdmin("idUsuario"), guardarAsistenciaMasiva);
router.get("/asistencia-fecha", requireRole("docente", "admin"), getAsistenciaGuardada); 
router.get("/asistencia-resumen/:idCurso/:idMateria", requireRole("docente", "admin"), getResumenAsistenciaCurso);

export default router;