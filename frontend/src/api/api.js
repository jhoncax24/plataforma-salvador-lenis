import axios from "axios";

// 1. Configuramos la URL dinámica
// Vite utiliza import.meta.env para leer las variables de entorno
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const api = axios.create({
  baseURL: API_URL,
});

// ==========================================
// 1. INTERCEPTOR DE PETICIÓN (REQUEST) - ¡Faltaba esto!
// ==========================================
// Esto se ejecuta ANTES de que la petición salga hacia el backend
api.interceptors.request.use(
  (config) => {
    // Buscamos el token en el almacenamiento local
    const token = localStorage.getItem("cesl_token");
    
    // Si el usuario tiene un token guardado, lo inyectamos en las cabeceras
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ==========================================
// 2. INTERCEPTOR DE RESPUESTA (RESPONSE)
// ==========================================
// Esto se ejecuta cuando el backend nos responde
api.interceptors.response.use(
  (response) => {
    // Si la petición fue exitosa, la dejamos pasar normal
    return response;
  },
  (error) => {
    const requestUrl = error.config?.url || "";
    const isLoginRequest = requestUrl.includes("/auth/login");

    // Si el backend responde 401 en una ruta protegida (sin token o token vencido/inválido)
    if (error.response && error.response.status === 401 && !isLoginRequest) {
      console.warn("Sesión caducada o no autorizada. Redirigiendo al login...");
      
      localStorage.removeItem("cesl_token");
      localStorage.removeItem("cesl_user");
      
      if (window.location.pathname !== "/login" && window.location.pathname !== "/") {
        window.location.href = "/login";
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;