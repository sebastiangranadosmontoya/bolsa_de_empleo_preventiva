const vacantes = [
    {id: 1, titulo : "Desarrollador Node", modalidad: "remoto" },
    {id: 2, titulo : "Analista de datos", modalidad: "presencial" },
]

//Simular una esperar una respuesta de una base de datos

function esperar(ms){
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function obtenerVacantes(){
    await esperar(3000);
    return vacantes;
}

async function obtenerVacantePorId(id){
    const todas = await obtenerVacantes();
    const vacante = todas.find((v) => v.id === id);

    if (!vacante) {
        throw new Error("Vacante no encontrada");
    }
    return vacante;
}

async function main(){
    const id = 1;
    console.log("Buscando vacantes...");
    try {
        const vacante = await obtenerVacantePorId(id);
        console.log("Vacante encontrada: ", vacante.titulo);
        const resultado = await obtenerVacantes();
        console.log("Encontradas: ", resultado.length);
    } catch (error) {
        console.error("Algo fallo:", error.message);
    }
    console.log("Fin");
}

main();