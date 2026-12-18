const vacantes = [
    { id: 1, titulo: "Desarrollador Node", modalidad: "remoto" },
    { id: 2, titulo: "Analista de datos", modalidad: "presencial" },
];

// Simula la espera de una respuesta de una base de datos
function esperar(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function obtenerVacantes() {
    await esperar(3000);
    return vacantes;
}

async function obtenerVacantePorId(id) {
    const todas = await obtenerVacantes();
    const vacante = todas.find((v) => v.id === id);

    if (!vacante) {
        throw new Error("Vacante no encontrada");
    }
    return vacante;
}

module.exports = { obtenerVacantes, obtenerVacantePorId };