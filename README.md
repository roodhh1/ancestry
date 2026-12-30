# Raíces libanesas · familia Hernández Gimate

Sitio estático con la investigación sobre las familias **Jottar** y **Gimate**, que salieron del norte del Líbano y llegaron a la sierra de Hidalgo y Veracruz entre 1902 y 1917.

- `index.html` — el resumen, para la familia.
- `expediente.html` — la versión larga, con la evidencia completa.
- `assets/style.css` — una sola hoja de estilo para las dos páginas.
- `assets/app.js` — el menú superior y los saltos a cada sección.
- `assets/arbol.js` — los datos y el dibujo del árbol. 

El sitio es público: no poner nombres de personas vivas, ni familiares ni coincidencias de ADN.
- `img/` — fotos de las actas originales.

No hay build, ni dependencias, ni framework. Son archivos estáticos: se abren con doble clic o se suben tal cual.

## Publicado en

**https://roodhh1.github.io/ancestry/**

## Cómo está configurado

1. Repositorio: [`roodhh1/ancestry`](https://github.com/roodhh1/ancestry).
2. Para trabajar en él:

   ```bash
   git clone https://github.com/roodhh1/ancestry.git
   cd ancestry
   ```

3. Pages está en **Settings → Pages**, *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
4. Cada `git push` a `main` vuelve a publicar el sitio en uno o dos minutos.

El archivo `.nojekyll` está incluido para que GitHub sirva los archivos tal cual, sin procesarlos.

### Si lo quieres en un dominio propio

Agrega un archivo `CNAME` en la raíz con el dominio, por ejemplo `raices.ejemplo.com`, y apunta el DNS a GitHub Pages.

## Notas técnicas

- Tipografías desde Google Fonts: Fraunces (títulos), Inter (texto), Amiri (árabe).
- Siempre en colores claros, sin modo oscuro.
- Mapas: iframes de Google Maps, sin clave de API.
- Cada sección tiene su propio ancla: `index.html#docs`, `expediente.html#adn`, etc. Los enlaces se pueden compartir directamente.
- Las imágenes cargan en diferido (`loading="lazy"`), con `width` y `height` para que los saltos no se muevan.
- Ilustraciones: tinta y acuarela, originales del sitio (`img/*.webp`, `img/azulejo.svg`, `img/papel.webp`). Mandan los motivos libaneses: triple arco, cedro, mosaico. Lo mexicano acompaña: sierra de Hidalgo, flores y aves inspiradas en los tenangos otomíes.

## Si hay que actualizar el contenido

Las dos páginas son HTML plano y están comentadas por sección. Para cambiar un dato, basta con buscar el texto y editarlo. Si se agrega un documento nuevo, se copia un bloque `<article class="doc">` y se cambia la imagen, el título y el pie.
