# Bocetos originales

Material de referencia del que partió el proyecto. **No forma parte del
sitio**: Next.js ignora esta carpeta por completo y nada de acá llega a
producción.

Se conserva para poder rastrear de dónde salió cada decisión de diseño.

## Qué hay acá

- **Los 5 HTML** que sirvieron de referencia visual. Estaban hechos con
  Tailwind por CDN, FontAwesome, Playfair Display + Inter y una paleta
  cálida. Nada de ese andamiaje se migró: se conservó la estructura, la
  jerarquía y el ritmo, y se reconstruyó sobre la identidad definitiva.
- **Los Términos y Condiciones** en su formato original. Las copias que
  usa el sitio están en `content/terminos/`.

## Dónde terminó cada sección

### 01 · Home

| Sección del boceto | Dónde está ahora |
| --- | --- |
| Header flotante | `components/layout/Navbar.js` |
| Hero con imagen de fondo | `components/sections/HeroHome.js` + `FondoHero.js` — ahora rota entre varias imágenes |
| Marquee de contorno | `components/sections/Marquee.js` |
| Instituto (5/7, stats, beneficios) | Home + página `/instituto` |
| Cita en franja oscura | `components/sections/Cita.js` |
| Formaciones (3 bloques) | `components/sections/BloquePartido.js` |
| Bento de beneficios | `components/sections/Beneficios.js` |
| Director | Home + página `/director` |
| Staff asimétrico | Página `/staff` |
| Galería desfasada | Home + página `/galeria` con lightbox |
| Carrusel de reseñas | `content/reviews.js` — **sin migrar**: el testimonio del boceto era inventado. Se renderiza cuando se carguen las reseñas reales de Google |
| CTA final | `components/sections/FranjaCTA.js` |
| Footer de 4 columnas | `components/layout/Footer.js` |
| Newsletter | **Eliminado** — fuera del alcance de la Etapa 1 |

### 02 · Cursos

| Sección del boceto | Dónde está ahora |
| --- | --- |
| Hero centrado | `/cursos` |
| Fichas de curso | `BloquePartido.js`, alimentado por `content/courses.js` |
| Aprender haciendo (5 disciplinas) | `/cursos` |
| Workshops | `/workshops` y `content/workshops.js` — solo el confirmado por el cliente |

### 03 · Curso Inicial

| Sección del boceto | Dónde está ahora |
| --- | --- |
| Hero de curso | `/cursos/[slug]` |
| Temario numerado | `content/courses.js` → `temario` |
| Mini galería (mosaico 8/4) | `components/courses/MiniGaleria.js` |
| Beneficios | `components/sections/Beneficios.js` |
| Horarios con estados | `components/courses/TablaHorarios.js` + `content/horarios.js` |

### 04 · Instituto

| Sección del boceto | Dónde está ahora |
| --- | --- |
| Hero + imagen apaisada | `/instituto` |
| Historia con columna sticky | `/instituto` |
| Metodología numerada | `content/beneficios.js` → `metodologia` |
| Beneficios + collage | `/instituto` |
| Ubicación (era un placeholder) | `components/sections/Ubicacion.js` — ahora es Google Maps real |

### 05 · Contacto

| Sección del boceto | Dónde está ahora |
| --- | --- |
| Canales de contacto | `/contacto` |
| Mapa decorativo falso | `Ubicacion.js` |
| Formulario sin lógica | `components/forms/FormularioContacto.js` — ahora valida en cliente y servidor |

## Lo que se corrigió al migrar

- **Navbar:** los bocetos tenían cuatro versiones distintas (de 8 a 4
  ítems). Unificada en `content/navigation.js`.
- **Footer:** tenía cuatro versiones. Queda la completa en todas las rutas.
- **Menú mobile:** no existía. Por debajo de 1024px la navegación
  desaparecía entera.
- **Botón flotante de WhatsApp:** no existía, y los 14 enlaces de WhatsApp
  apuntaban a `#`.
- **`rounded-jumbo`:** se usaba 9 veces en la Home pero nunca estuvo
  definida en la config de Tailwind, así que no renderizaba nada.
- **Contenido inventado:** los tres docentes, el testimonio y la
  estadística de "2000+ alumnos" no se migraron. Ver `PENDIENTES.md`.
