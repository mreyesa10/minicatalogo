// Este archivo guarda los productos de ejemplo del catálogo
// y las funciones para consultarlos.

// Cada producto es un objeto con sus datos entre llaves { }
const productos = [
  { id: 1, nombre: 'Cuaderno universitario', precio: 2.5, categoria: 'papeleria' },
  { id: 2, nombre: 'Lapicero azul', precio: 0.5, categoria: 'papeleria' },
  { id: 3, nombre: 'Mochila escolar', precio: 25, categoria: 'accesorios' },
  { id: 4, nombre: 'Botella de agua', precio: 6, categoria: 'accesorios' },
  { id: 5, nombre: 'Calculadora científica', precio: 18, categoria: 'tecnologia' }
];

// Devuelve la lista completa de productos
function listarProductos() {
  return productos;
}

// Busca un producto por su id. Si no existe, devuelve undefined (nada)
function buscarProductoPorId(id) {
  return productos.find(function (producto) {
    return producto.id === id;
  });
}

// Devuelve solo los productos de una categoria.
// Convierte el texto a minusculas para que "Accesorios" y "accesorios"
// funcionen igual.
function filtrarPorCategoria(categoria) {
  return productos.filter(function (producto) {
    return producto.categoria === categoria.toLowerCase();
  });
}

// Devuelve la lista de categorias sin repetirlas.
function listarCategorias() {
  const categorias = [];
  productos.forEach(function (producto) {
    if (!categorias.includes(producto.categoria)) {
      categorias.push(producto.categoria);
    }
  });
  return categorias;
}

// Exportamos las funciones para usarlas desde otros archivos y en las pruebas
module.exports = { listarProductos, buscarProductoPorId, filtrarPorCategoria, listarCategorias };