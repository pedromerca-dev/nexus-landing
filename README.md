# NEXUS — Landing page

Landing pública independiente construida con Next.js 14, React, TypeScript y CSS responsive. No modifica ni incluye autenticación o módulos internos de la aplicación NEXUS.

## Configuración

1. Instala Node.js 18.17 o superior.
2. Ejecuta `npm install`.
3. Copia `.env.example` a `.env.local`.
4. Reemplaza `NEXT_PUBLIC_APP_URL` por la URL pública real de la aplicación NEXUS.
5. Ejecuta `npm run dev` y abre `http://localhost:3000`.
6. Ejecuta `npm run build` para validar la compilación de producción.

## Integración

La landing está pensada para desplegarse como sitio público independiente o integrarse como una ruta pública en el proyecto existente. Para integrarla en el repositorio actual, adapta `app/page.tsx`, `app/globals.css`, `app/layout.tsx` y copia `public/assets` respetando las convenciones del proyecto.

## Contenido y precisión

- Los precios y créditos reflejan el pitch compartido: Gratis S/ 0.00 con 20 créditos y Premium S/ 39.90 con 600 créditos.
- El contenido indica que la implementación actual de generación está disponible para Educación Primaria.
- La interfaz del planificador del hero es una representación visual conceptual, no una captura de funcionalidades reales.
- La fotografía del aula y el logotipo se extrajeron de la presentación PITCH NEXUS compartida.
- Los botones de acceso usan `NEXT_PUBLIC_APP_URL`; reemplaza el valor de ejemplo antes de publicar.
