const vacantes = [
  { title: "Desarrollador Node", location: "Medellín", modality: "remoto" },
  { title: "Analista de datos", location: "Bogotá", modality: "presencial" },
  { title: "Diseñador UX", location: "Medellín", modality: "híbrido" },
  { title: "Agente", location: "Cali", modality: "presencial" },
];

function filtrarPorModalidad(modalidad) {
  return vacantes.filter((v) => v.modality === modalidad);
}

function buscarPorTitulo(texto) {
  return vacantes.filter((v) =>
    v.title.toLowerCase().includes(texto.toLowerCase())
  );
}

console.log(filtrarPorModalidad("remoto"));
console.log(buscarPorTitulo("diseñ"));
console.log(buscarPorTitulo("agente"));
console.log(filtrarPorModalidad("presencial"));