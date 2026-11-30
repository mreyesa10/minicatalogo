// Pruebas del filtro de productos por categoria en la API.

const request = require('supertest');
const { cargarConfiguracion } = require('../src/config');
const { crearApp } = require('../src/app');

describe('Filtro de productos por categoria', function () {
  const app = crearApp(cargarConfiguracion('basica'));

  test('?categoria=accesorios devuelve solo los accesorios', async function () {
    const respuesta = await request(app).get('/productos?categoria=accesorios');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.length).toBe(2);
    const todosSonAccesorios = respuesta.body.every(function (producto) {
      return producto.categoria === 'accesorios';
    });
    expect(todosSonAccesorios).toBe(true);
  });

  test('?categoria=inexistente devuelve una lista vacia', async function () {
    const respuesta = await request(app).get('/productos?categoria=inexistente');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.length).toBe(0);
  });

  test('sin ?categoria devuelve todos los productos', async function () {
    const respuesta = await request(app).get('/productos');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.length).toBe(5);
  });
});
