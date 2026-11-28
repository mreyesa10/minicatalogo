// Pruebas de la carga y validación de la configuración de variantes.

const { cargarConfiguracion, validarConfiguracion } = require('../src/config');

describe('Configuración de variantes', function () {
  test('carga la variante básica sin favoritos ni descuentos', function () {
    const config = cargarConfiguracion('basica');
    expect(config.variante).toBe('basica');
    expect(config.caracteristicas.favoritos).toBe(false);
    expect(config.caracteristicas.descuentos).toBe(false);
  });

  test('carga la variante premium con favoritos y descuentos', function () {
    const config = cargarConfiguracion('premium');
    expect(config.variante).toBe('premium');
    expect(config.caracteristicas.favoritos).toBe(true);
    expect(config.caracteristicas.descuentos).toBe(true);
  });

  test('rechaza una variante desconocida', function () {
    expect(function () {
      cargarConfiguracion('inexistente');
    }).toThrow('Variante desconocida');
  });

  test('detecta una característica que no es true ni false', function () {
    const configIncorrecta = {
      variante: 'premium',
      nombre: 'Prueba',
      caracteristicas: { favoritos: 'si', descuentos: true }
    };
    const errores = validarConfiguracion(configIncorrecta);
    expect(errores.length).toBe(1);
  });
});