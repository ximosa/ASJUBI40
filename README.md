# ASJUBI40 · Jubilación anticipada sin penalizar

Web estática de la campaña ciudadana **ASJUBI40**, que reclama una jubilación justa para quienes han cotizado durante largas carreras laborales. El lema de la iniciativa es: **«40 años son 40 años»**.

## Qué incluye

- Landing page adaptable a móvil, con navegación accesible y enlaces directos a las secciones principales.
- Información sobre la reivindicación, cifras comunicadas por la asociación y cronología de la campaña.
- Calculadora orientativa de la reducción estimada en la pensión.
- Enlaces al canal oficial de YouTube y opciones para compartir la campaña.
- Llamada a la acción para firmar la petición de Change.org y enlaces a las redes oficiales.
- Estilos con Tailwind CSS 4 y CSS propio; salida estática generada con Astro.

> **Firmas:** la recogida de firmas se realiza directamente en Change.org; este sitio no almacena datos personales.

## Requisitos

- Node.js 22.23.4 o posterior.
- npm.

## Desarrollo local

```bash
npm install
npm run dev
```

El proyecto estático se puede compilar y previsualizar con:

```bash
npm run build
npm run preview
```

## Publicación en GitHub Pages

El repositorio incluye un workflow de GitHub Actions en `.github/workflows/deploy.yml`. Cada push a `main` compila el sitio y lo publica automáticamente. La configuración de Astro detecta el nombre del repositorio en GitHub Actions y prepara la ruta base para un sitio de proyecto, como `https://ximosa.github.io/ASJUBI40/`.

Para activar la publicación:

1. En GitHub, abre el repositorio **ASJUBI40** y entra en **Settings → Pages**.
2. En **Build and deployment**, selecciona **GitHub Actions** como fuente.
3. Sube estos cambios a la rama `main` (o haz merge a `main`).
4. Abre la pestaña **Actions** y espera a que el workflow **Deploy to GitHub Pages** termine correctamente.
5. La URL del sitio aparecerá en **Settings → Pages**. Para este repositorio será normalmente `https://ximosa.github.io/ASJUBI40/`.

Si el workflow no puede publicar, revisa **Settings → Actions → General → Workflow permissions** y permite los permisos de escritura necesarios para Pages.

## Estructura principal

```text
src/
  components/     Componentes Astro de la página
  data/           Contenido estructurado de cronología y vídeos
  layouts/        Layout con metadatos y estructura global
  pages/          Rutas del sitio
  styles/         Estilos globales y tema Tailwind
.github/workflows/deploy.yml
```

## Contenido y datos

Las cifras mostradas se presentan como estimaciones y reivindicaciones difundidas por ASJUBI40. La cronología es un resumen general de la campaña, no un registro fechado de hitos. Conviene revisar y actualizar estos contenidos con fuentes y fechas oficiales antes de usar la web como referencia informativa.

## Licencia

No se ha especificado una licencia de distribución. Consulta con la asociación antes de reutilizar su nombre, marca o materiales.
