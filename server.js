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

app.get("/clientes",(req, res) =>{
    res.send("Listado de clientes");
});

app.get("/clientes/:id",(req, res) =>{

    const id=req.params.id;
    res.send("Listado de clientes: " + id);
});

app.get("/clientes",(req, res) =>{

    const nombre=req.query.nombre;
    const apellido=req.query.apellido;

    if(apellido==null){
        res.send("Listado de cliente" + nombre);
    }else{
        res.send("Listado de clientes " + nombre + " " + apellido);
    }
    res.send("Listado de clientes: " + id);
});

app.get("/productos",(req, res) =>{
    res.send("Listado de productos");
});
app.get("/pedidos",(req, res) =>{
    res.send("Listado de pedidos");
});

//app.post("/productos",(req, res) =>{
  //  res.send("Listado de productos");
//});
app.post("/pedidos",(req, res) =>{
    res.send("Listado de pedidos, es una llamada por POST");
});

app.put("/productos",(req, res) =>{
    res.send("Listado de productos, es una llamada PUT");
});

app.post("/productos",(req, res) =>{
  const contenido = req.body;
  const otroNombre=req.query.otroNombre;

    /*for (let index = 0; index < contenido; index++){
        const element = contenido[index];
        console.log(element);
    }
    console.log(contenido);
*/

    res.send("Listado de productos, es una llamada POST" + otroNombre + " " + contenido.nombre);
});

app.put("/pedidos",(req, res) =>{
  
    res.send("Listado de pedidos, es una llamada por PUT");
});

// Definir el puerto donde escuchará el servidor
const PORT = 3000;
// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
console.log(`✅ Servidor en ejecución: http://localhost:${PORT}`);
});