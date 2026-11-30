// Este archivo crea la API con Express.
// Las funcionalidades opcionales (favoritos y descuentos)
// se activan o no según la configuración de la variante.

const express = require('express');
const { listarProductos, buscarProductoPorId, filtrarPorCategoria, listarCategorias } = require('./datos');

const DESCUENTO = 0.1; // 10 % de descuento en la variante premium

// Esta función recibe la configuración y devuelve la aplicación lista
function crearApp(config) {
  const app = express();
  app.use(express.json());

  // Lista de ids de productos favoritos (se guarda en memoria)
  const favoritos = [];

  // Si los descuentos están activados, agrega el campo precioConDescuento
  function aplicarDescuento(producto) {
    if (!config.caracteristicas.descuentos) {
      return producto;
    }
    const precioConDescuento =
      Math.round(producto.precio * (1 - DESCUENTO) * 100) / 100;
    // Los tres puntos copian los datos del producto y luego se agrega el nuevo campo
    return { ...producto, precioConDescuento: precioConDescuento };
  }

  // --- Características obligatorias (están en las dos variantes) ---

  // Verificar el estado del servicio
  app.get('/salud', function (req, res) {
    res.json({ estado: 'ok', variante: config.variante, nombre: config.nombre });
  });

  // Listar todos los productos.
  // Si la peticion trae ?categoria=xxx, devuelve solo los de esa categoria.
  app.get('/productos', function (req, res) {
    let lista = listarProductos();
    const categoria = req.query.categoria;
    if (typeof categoria === 'string') {
      lista = filtrarPorCategoria(categoria);
    }
    res.json(lista.map(aplicarDescuento));
  });

  // Consultar un producto por su id
  app.get('/productos/:id', function (req, res) {
    const id = Number(req.params.id);
    const producto = buscarProductoPorId(id);
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(aplicarDescuento(producto));
  });

  // Listar las categorias disponibles
  app.get('/categorias', function (req, res) {
    res.json(listarCategorias());
  });

  // --- Característica opcional: favoritos (solo en la variante premium) ---

  if (config.caracteristicas.favoritos) {
    // Marcar un producto como favorito
    app.post('/favoritos/:id', function (req, res) {
      const id = Number(req.params.id);
      if (!buscarProductoPorId(id)) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      if (!favoritos.includes(id)) {
        favoritos.push(id);
      }
      res.status(201).json({ favoritos: favoritos });
    });

    // Ver los productos favoritos
    app.get('/favoritos', function (req, res) {
      const lista = favoritos.map(buscarProductoPorId).map(aplicarDescuento);
      res.json(lista);
    });
  }

  return app;
}

module.exports = { crearApp };