import { Router } from "express"; 
import {
  authenticateToken,
  requireRole,
  requireSelfOrAdmin,
  requireAcudienteOwner,
  requireEstudianteAccess
} from "../middlewares/auth.middleware.js";
import upload from '../middlewares/upload.middleware.js';
import { 
  getAcudienteProfile, 
  getEstudiantesByAcudiente,
  updateAcudienteProfile, 
  updateEstudianteProfile, 
  changePassword, 
  vincularEstudianteAcudiente,
  getNotasEstudiante,
  getEventosCalendario,
  crearEventoCalendario, 
  deleteEventoCalendario,
  getTodasLasMaterias,
  getEstadoMatricula,
  registrarMatriculaLinea,
  getPlanillaDetalle,
  getEstudianteProfile,
  getHorarioEstudiante,
  getObservacionesAcudiente,
  getAsistenciaAcudiente,
  getFechaLimiteMatricula,
  getMateriasPorCurso,
  guardarComprobanteMatricula,
  subirComprobanteMatricula
} from "../controllers/users.controller.js";

const router = Router();

// Todas las rutas de /api/users requieren autenticación JWT
router.use(authenticateToken);

// Catálogos y configuración accesibles a usuarios autenticados
router.get("/materias/todas", getTodasLasMaterias);
router.get("/materias/curso/:idCurso", getMateriasPorCurso);
router.get('/matricula/limite', getFechaLimiteMatricula);

// Rutas de Acudiente
router.get("/acudiente/perfil/:idUsuario", requireRole("acudiente", "admin"), requireSelfOrAdmin("idUsuario"), getAcudienteProfile);
router.get("/acudiente/:idAcudiente/estudiantes", requireRole("acudiente", "admin"), requireAcudienteOwner("idAcudiente"), getEstudiantesByAcudiente);
router.put("/acudiente/perfil/:id", requireRole("acudiente", "admin"), requireSelfOrAdmin("id"), updateAcudienteProfile);
router.get("/acudiente/:idAcudiente/eventos", requireRole("acudiente", "admin"), requireAcudienteOwner("idAcudiente"), getEventosCalendario);
router.post("/acudiente/eventos", requireRole("acudiente", "admin"), crearEventoCalendario);
router.delete("/acudiente/eventos/:idEvento", requireRole("acudiente", "admin"), deleteEventoCalendario);
router.post("/acudiente/matricula", requireRole("acudiente", "admin"), registrarMatriculaLinea);
router.put("/acudiente/matricula/comprobante", requireRole("acudiente", "admin"), guardarComprobanteMatricula);
router.post("/acudiente/matricula/comprobante/upload", requireRole("acudiente", "admin"), upload.single('comprobante'), subirComprobanteMatricula);

// Rutas de Estudiante gestionadas por su Acudiente (o Admin)
router.put("/estudiante/perfil/:id", requireRole("acudiente", "admin"), requireEstudianteAccess("id"), updateEstudianteProfile);
router.get("/estudiante/:idEstudiante/notas", requireRole("acudiente", "estudiante", "admin"), requireEstudianteAccess("idEstudiante"), getNotasEstudiante);
router.get("/estudiante/:idEstudiante/observador", requireRole("acudiente", "estudiante", "admin"), requireEstudianteAccess("idEstudiante"), getObservacionesAcudiente);
router.get("/estudiante/:idEstudiante/asistencia", requireRole("acudiente", "estudiante", "admin"), requireEstudianteAccess("idEstudiante"), getAsistenciaAcudiente);
router.get("/estudiante/:idEstudiante/matricula", requireRole("acudiente", "estudiante", "admin"), requireEstudianteAccess("idEstudiante"), getEstadoMatricula);

// Rutas de perfil/horario directo del estudiante
router.get("/perfil/:idUsuario", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), getEstudianteProfile);
router.get("/horario/:idUsuario", requireRole("estudiante", "admin"), requireSelfOrAdmin("idUsuario"), getHorarioEstudiante);

// Cambio de contraseña y vinculación
router.put("/password", requireRole("acudiente", "estudiante", "admin"), changePassword);
router.post("/vincular", requireRole("admin"), vincularEstudianteAcudiente);

// Planilla
router.get("/planilla/:idCurso/:idMateria/:periodo", requireRole("docente", "acudiente", "admin"), getPlanillaDetalle);

export default router;