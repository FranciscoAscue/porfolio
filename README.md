# Portafolio de Francisco Ascue

Sitio personal construido con Astro para presentar el perfil profesional de Francisco Ascue Orosco en bioinformática, ciencia de datos, investigación y docencia.

## Qué incluye

- Inicio con presentación profesional y accesos rápidos
- Página "Sobre mí" con trayectoria, habilidades y contacto
- Página de proyectos con repositorios y recursos públicos de GitHub
- Sección opcional de notas y artículos en Markdown
- Tema claro/oscuro

## Desarrollo

1. Instala dependencias:

```bash
npm install
```

2. Levanta el servidor local:

```bash
npm run dev
```

3. Genera la versión de producción:

```bash
npm run build
```

## Project Structure

```
├── src/
│   ├── components/         # Componentes compartidos
│   ├── config/             # Contenido principal del portafolio
│   ├── content/            # Posts en Markdown
│   └── pages/              # Rutas Astro
└── public/                 # Assets estáticos
```

## Personalización

- El contenido principal del sitio vive en `src/config/content.ts`
- Los posts de la sección de notas viven en `src/content/posts/`
- Los componentes reutilizables están en `src/components/`

## Stack

- Astro 5
- Tailwind CSS
- TypeScript
- Markdown
