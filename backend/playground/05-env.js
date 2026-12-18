require("dotenv").config();

console.log("App:", process.env.NOMBRE_APP);
console.log("Puerto:", process.env.PUERTO);
console.log("Tipo del puerto:", typeof process.env.PUERTO);