// Este archivo arranca la API.
// La variante se elige con la variable de entorno VARIANTE
// (basica o premium). Si no se indica, usa basica.

const { cargarConfiguracion } = require('./config');
const { crearApp } = require('./app');

// Render y otros servicios indican el puerto con la variable PORT.
// En tu computador se usa el 3000.
const PUERTO = process.env.PORT || 3000;

const config = cargarConfiguracion();
const app = crearApp(config);

app.listen(PUERTO, function () {
  console.log(config.nombre + ' escuchando en http://localhost:' + PUERTO);
});