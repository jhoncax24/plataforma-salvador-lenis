import { Router } from 'express';
import { authenticateToken, requireRole, requireSelfOrAdmin } from '../middlewares/auth.middleware.js';
import { enviarMensaje, obtenerConversacion, obtenerContactos, buscarContactos } from '../controllers/chat.controller.js';

const router = Router();

// Solo acudientes, docentes y admins autenticados pueden usar el chat
router.use(authenticateToken, requireRole('acudiente', 'docente', 'admin'));

router.post('/mensaje', enviarMensaje);
router.get('/conversacion/:id_usuario1/:id_usuario2', obtenerConversacion);
router.get('/contactos/:id_usuario', requireSelfOrAdmin('id_usuario'), obtenerContactos);
router.get('/buscar/:id_usuario', requireSelfOrAdmin('id_usuario'), buscarContactos);

export default router;