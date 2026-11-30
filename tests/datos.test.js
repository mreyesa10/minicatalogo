// Pruebas de los datos de productos y del filtro por categoria.

const {
  listarProductos,
  buscarProductoPorId,
  filtrarPorCategoria
} = require('../src/datos');

describe('Datos de productos', function () {
  test('lista los 5 productos de ejemplo', function () {
    expect(listarProductos().length).toBe(5);
  });

  test('busca un producto por su id', function () {
    const producto = buscarProductoPorId(3);
    expect(producto.nombre).toBe('Mochila escolar');
  });

  test('devuelve undefined si el id no existe', function () {
    expect(buscarProductoPorId(999)).toBeUndefined();
  });

  test('filtra los productos por categoria', function () {
    const resultado = filtrarPorCategoria('papeleria');
    expect(resultado.length).toBe(2);
  });

  test('filtra sin importar mayusculas o minusculas', function () {
    const resultado = filtrarPorCategoria('Accesorios');
    expect(resultado.length).toBe(2);
  });

  test('devuelve lista vacia si la categoria no existe', function () {
    expect(filtrarPorCategoria('juguetes').length).toBe(0);
  });
});
