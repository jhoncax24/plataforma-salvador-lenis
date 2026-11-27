import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { pool } from "../config/db.js";

dotenv.config();

export function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Token requerido" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(401).json({ error: "Token inválido o expirado" });
    }
    req.user = user;
    next();
  });
}

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Acceso denegado: permisos insuficientes" });
    }
    next();
  };
}

export function requireSelfOrAdmin(paramName = "idUsuario") {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    if (req.user.role === "admin") {
      return next();
    }
    const targetId = Number(req.params[paramName]);
    if (!targetId || targetId !== Number(req.user.id)) {
      return res.status(403).json({ error: "Acceso denegado: no puedes acceder a datos de otro usuario" });
    }
    next();
  };
}

export function requireSelfForRoles(rolesToRestrict, paramName = "idUsuario") {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    if (!rolesToRestrict.includes(req.user.role)) {
      return next();
    }
    const targetId = Number(req.params[paramName]);
    if (!targetId || targetId !== Number(req.user.id)) {
      return res.status(403).json({ error: "Acceso denegado: no puedes acceder a datos de otro usuario" });
    }
    next();
  };
}

export function requireAcudienteOwner(paramName = "idAcudiente") {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    if (req.user.role === "admin") {
      return next();
    }
    const idAcudiente = Number(req.params[paramName]);
    if (!idAcudiente) {
      return res.status(400).json({ error: "idAcudiente inválido" });
    }
    try {
      const { rows } = await pool.query(
        "SELECT id_acudiente FROM acudientes WHERE id_acudiente = $1 AND id_usuario = $2",
        [idAcudiente, req.user.id]
      );
      if (rows.length === 0) {
        return res.status(403).json({ error: "Acceso denegado: este perfil de acudiente no te pertenece" });
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}

export async function isEstudianteOwnedByUser(user, idEstudiante) {
  if (!user) return false;
  if (user.role === "admin") return true;

  const estId = Number(idEstudiante);
  if (!estId) return false;

  if (user.role === "acudiente") {
    const { rows } = await pool.query(
      `SELECT e.id_estudiante
       FROM estudiantes e
       JOIN acudientes a ON e.id_acudiente = a.id_acudiente
       WHERE e.id_estudiante = $1 AND a.id_usuario = $2`,
      [estId, user.id]
    );
    return rows.length > 0;
  }

  if (user.role === "estudiante") {
    const { rows } = await pool.query(
      "SELECT id_estudiante FROM estudiantes WHERE id_estudiante = $1 AND id_usuario = $2",
      [estId, user.id]
    );
    return rows.length > 0;
  }

  return false;
}

export function requireEstudianteAccess(paramName = "idEstudiante") {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "No autenticado" });
    }
    if (req.user.role === "admin") {
      return next();
    }
    try {
      const allowed = await isEstudianteOwnedByUser(req.user, req.params[paramName]);
      if (!allowed) {
        return res.status(403).json({ error: "Acceso denegado: no tienes permisos sobre este estudiante" });
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}
