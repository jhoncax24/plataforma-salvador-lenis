const API_URL = "http://localhost:4000/api/auth/register";
const PASSWORD = "123456";

// Cantidades requeridas
const TOTAL_DOCENTES = 100;
const TOTAL_CURSOS = 22;
const ESTUDIANTES_POR_CURSO = 15;
const TOTAL_ESTUDIANTES = TOTAL_CURSOS * ESTUDIANTES_POR_CURSO; // 330
const TOTAL_ACUDIENTES = Math.ceil(TOTAL_ESTUDIANTES / 1.5); // ~220 para promediar 1 a 3 hijos

async function registerUser(role, index) {
    const prefijoDoc = role === 'docente' ? '10' : role === 'acudiente' ? '20' : '30';
    
    const payload = {
        username: `${role}.${index}`,
        password: PASSWORD,
        role: role,
        nombre_completo: `${role.charAt(0).toUpperCase() + role.slice(1)} Prueba ${index}`,
        documento: `${prefijoDoc}000${index}`
    };

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`Status ${res.status}`);
        console.log(`✅ [${role}] ${payload.username} creado.`);
    } catch (error) {
        console.error(`❌ Error en ${payload.username}:`, error.message);
    }
}

async function runSeed() {
    console.log("Iniciando registro masivo vía API...");

    console.log(`\n--- Creando ${TOTAL_DOCENTES} Docentes ---`);
    for (let i = 1; i <= TOTAL_DOCENTES; i++) await registerUser("docente", i);

    console.log(`\n--- Creando ${TOTAL_ACUDIENTES} Acudientes ---`);
    for (let i = 1; i <= TOTAL_ACUDIENTES; i++) await registerUser("acudiente", i);

    console.log(`\n--- Creando ${TOTAL_ESTUDIANTES} Estudiantes ---`);
    for (let i = 1; i <= TOTAL_ESTUDIANTES; i++) await registerUser("estudiante", i);

    console.log("\n🚀 ¡Todos los usuarios fueron creados exitosamente!");
}

runSeed();