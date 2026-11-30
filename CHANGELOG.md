# Registro de cambios

Aquí se anotan los cambios importantes de cada versión. El formato sigue
el versionado semántico (https://semver.org/lang/es/).

## [1.1.0] - 2026-11-30

### Agregado
- Filtro de productos por categoría en la ruta /productos
  (?categoria=xxx).
- Nueva ruta /categorias que lista las categorías disponibles.
- Pruebas automatizadas de los datos y del filtro.
- README con instrucciones de uso.
- Plantilla para los Pull Request.

### Cambiado
- La versión del proyecto pasa a 1.1.0.

## [1.0.0] - 2026-11-28

### Agregado
- API de catálogo de productos con Express (rutas /salud, /productos y
  /productos/:id).
- Dos variantes (básica y premium) controladas por archivos de
  configuración, con validación.
- Favoritos y precio con descuento en la variante premium.
- 11 pruebas automatizadas con Jest.
- Integración continua con GitHub Actions y generación de artefacto.
- Despliegue automático en Render, condicionado a que las pruebas pasen.
