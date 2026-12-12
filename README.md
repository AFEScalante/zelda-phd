# Templo de la tesis

Un juego de puzzles para celebrar la graduación de Agus.

## Desarrollo local

Se requiere Node.js 24 y pnpm. Instala las dependencias con `pnpm install --frozen-lockfile` y ejecuta `pnpm dev`.

Para validar el proyecto:

```sh
pnpm run typecheck
pnpm test
pnpm run build
```

## Despliegue en Vercel

1. Confirma los cambios y recursos necesarios en Git y súbelos a `main`.
2. Importa el repositorio en Vercel y configura `main` como rama de producción.
3. Despliega el proyecto. `vercel.json` configura la instalación, la compilación y la publicación de `dist/public`; no se requieren variables de entorno.

La aplicación se publica como sitio estático, sin funciones de servidor. Si se añaden rutas dinámicas, acciones de servidor o API, habrá que revisar la configuración de despliegue.
