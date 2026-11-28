// Pruebas de la API en las dos variantes.
// supertest envía peticiones a la app sin necesidad de encender un servidor.

const request = require('supertest');
const { cargarConfiguracion } = require('../src/config');
const { crearApp } = require('../src/app');

describe('API variante básica', function () {
  const app = crearApp(cargarConfiguracion('basica'));

  test('GET /salud responde ok y la variante básica', async function () {
    const respuesta = await request(app).get('/salud');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.variante).toBe('basica');
  });

  test('GET /productos lista los productos sin precio con descuento', async function () {
    const respuesta = await request(app).get('/productos');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.length).toBe(5);
    expect(respuesta.body[0].precioConDescuento).toBeUndefined();
  });

  test('GET /productos/999 devuelve 404', async function () {
    const respuesta = await request(app).get('/productos/999');
    expect(respuesta.status).toBe(404);
  });

  test('GET /favoritos no existe en la variante básica', async function () {
    const respuesta = await request(app).get('/favoritos');
    expect(respuesta.status).toBe(404);
  });
});

describe('API variante premium', function () {
  const app = crearApp(cargarConfiguracion('premium'));

  test('GET /productos incluye el precio con descuento', async function () {
    const respuesta = await request(app).get('/productos');
    expect(respuesta.status).toBe(200);
    // El primer producto cuesta 2.5 y con 10 % de descuento queda en 2.25
    expect(respuesta.body[0].precioConDescuento).toBe(2.25);
  });

  test('POST /favoritos/2 agrega el producto a favoritos', async function () {
    const respuesta = await request(app).post('/favoritos/2');
    expect(respuesta.status).toBe(201);
    expect(respuesta.body.favoritos).toEqual([2]);
  });

  test('POST /favoritos/999 devuelve 404', async function () {
    const respuesta = await request(app).post('/favoritos/999');
    expect(respuesta.status).toBe(404);
  });
});