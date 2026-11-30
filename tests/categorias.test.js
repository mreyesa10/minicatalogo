const request = require('supertest');
const { cargarConfiguracion } = require('../src/config');
const { crearApp } = require('../src/app');
const { listarCategorias } = require('../src/datos');

describe('Categorias', function () {
  test('listarCategorias devuelve las categorias sin repetir', function () {
    expect(listarCategorias()).toEqual(['papeleria', 'accesorios', 'tecnologia']);
  });

  test('GET /categorias devuelve las 3 categorias', async function () {
    const app = crearApp(cargarConfiguracion('basica'));
    const respuesta = await request(app).get('/categorias');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.length).toBe(3);
  });
});
