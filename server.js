// Importar el módulo de Express
import express from "express";
// Crear una instancia de la aplicación Express
const app = express();
// Middleware para poder procesar datos en formato JSON
app.use(express.json());
// Definir una ruta básica (endpoint) de prueba
app.get("/", (req, res) => {
res.send("Hola, soy Adrián Álvarez Cotta, ya es viernesyttytytytrytryt54654564rssdffd");
});
// Definir el puerto donde escuchará el servidor
const PORT = 3000;
// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
console.log(`✅ Servidor en ejecución: http://localhost:${PORT}`);
});