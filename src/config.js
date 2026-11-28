// Aqui cargamos la configuración de la variante (básica o premium)
// y revisamos que esté bien escrita.

const fs = require('fs');     // permite leer archivos
const path = require('path'); // permite armar rutas de carpetas

// Variantes y características que el sistema reconoce
const VARIANTES_VALIDAS = ['basica', 'premium'];
const CARACTERISTICAS_VALIDAS = ['favoritos', 'descuentos'];

// Revisa una configuración y devuelve una lista de errores.
// Si la lista está vacía, la configuración es correcta.
function validarConfiguracion(config) {
  const errores = [];

  if (!config || typeof config !== 'object') {
    return ['La configuración no es un objeto válido'];
  }

  if (!VARIANTES_VALIDAS.includes(config.variante)) {
    errores.push('La variante debe ser: ' + VARIANTES_VALIDAS.join(' o '));
  }

  if (typeof config.nombre !== 'string' || config.nombre.trim() === '') {
    errores.push('Falta el nombre de la aplicación');
  }

  const car = config.caracteristicas;
  if (!car || typeof car !== 'object') {
    errores.push('Falta la sección "caracteristicas"');
  } else {
    for (const nombre of CARACTERISTICAS_VALIDAS) {
      if (typeof car[nombre] !== 'boolean') {
        errores.push('La característica "' + nombre + '" debe ser true o false');
      }
    }
  }

  return errores;
}

// Carga el archivo JSON de la variante pedida.
// Si no se indica variante, usa la variable VARIANTE; si tampoco existe, usa "basica".
function cargarConfiguracion(variante = process.env.VARIANTE || 'basica') {
  if (!VARIANTES_VALIDAS.includes(variante)) {
    throw new Error('Variante desconocida: "' + variante + '"');
  }

  const ruta = path.join(__dirname, '..', 'config', variante + '.json');
  const config = JSON.parse(fs.readFileSync(ruta, 'utf8'));

  const errores = validarConfiguracion(config);
  if (errores.length > 0) {
    throw new Error('Configuración inválida: ' + errores.join(' | '));
  }

  return config;
}

// Exportamos las dos funciones para usarlas desde otros archivos y en las pruebas
module.exports = { cargarConfiguracion, validarConfiguracion };