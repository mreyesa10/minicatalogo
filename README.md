# MiniCatálogo

API de catálogo de productos hecha con Node.js y Express. Con una misma
base de código ofrece dos variantes: básica y premium.

Aplicación publicada: https://minicatalogo.onrender.com/salud

## Variantes

| Variante | Favoritos | Descuento del 10 % |
|---|---|---|
| basica | No | No |
| premium | Sí | Sí |

La variante se elige con la variable de entorno `VARIANTE`. Cada variante
tiene su archivo de configuración en la carpeta `config/`.

## Requisitos

- Node.js 22
- Git

## Instalación

```
git clone https://github.com/mreyesa10/minicatalogo.git
cd minicatalogo
npm install
```

## Ejecutar la API

Variante básica:

```
VARIANTE=basica npm start
```

Variante premium:

```
VARIANTE=premium npm start
```

La API queda disponible en http://localhost:3000. Si no se indica
variante, se usa la básica.

Estos comandos funcionan en Git Bash, Linux y macOS. En PowerShell
(Windows) se escribe así:

```
$env:VARIANTE="premium"; npm start
```

## Rutas de la API

| Ruta | Descripción | Variante |
|---|---|---|
| GET /salud | Estado del servicio | Todas |
| GET /productos | Lista de productos | Todas |
| GET /productos?categoria=xxx | Productos de una categoría | Todas |
| GET /productos/:id | Un producto por su id | Todas |
| GET /categorias | Lista de categorías disponibles | Todas |
| POST /favoritos/:id | Marcar un producto como favorito | Premium |
| GET /favoritos | Lista de favoritos | Premium |

## Pruebas

```
npm test
```

## Flujo de trabajo

- `main`: versiones estables. Cada cambio que llega aquí se publica
  automáticamente en Render, solo si las pruebas pasan.
- `develop`: donde se junta el trabajo nuevo.
- `feature/...`: una rama por cada funcionalidad, que se une a `develop`
  mediante Pull Request.
- Integración continua con GitHub Actions: en cada cambio se ejecutan las
  pruebas y se genera un artefacto.
- Las versiones se publican como releases con versionado semántico.

## Cómo contribuir

1. Crear una rama desde `develop`: `git switch -c feature/nombre`.
2. Hacer commits pequeños con mensajes claros (`feat:`, `fix:`, `test:`,
   `docs:`).
3. Ejecutar `npm test` antes de subir los cambios.
4. Abrir un Pull Request hacia `develop` y pedir una revisión.

## Equipo

- Mariana Reyes
- Kevin Davila
- German Riera
