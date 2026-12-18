const { obtenerVacantePorId } = require("./vacantes.service");

async function main() {
    const id = 1;
    console.log("Buscando vacantes...");
    try {
        const vacante = await obtenerVacantePorId(id);
        console.log("Vacante encontrada:", vacante);
    } catch (error) {
        console.error("Algo falló:", error.message);
    }
    console.log("Fin");
}

main();