# Ajustes visuales pendientes

Lista de correcciones de diseño a nivel global, para resolver por
etapas. **Nada de esto está implementado todavía.**

Cada punto anota el síntoma, la causa y el alcance, para poder atacarlo
de raíz y no página por página.

---

## Etapa 1 — El celeste sobre fondo oscuro

**Regla del cliente:** sobre fondo negro el celeste sirve para
*destacar*, no para el texto corriente. Los textos principales y los
párrafos explicativos van en blanco. El celeste queda para el subtítulo
(tipo "NIVEL AVANZADO") y para los puntitos de las listas.

**Por qué importa:** en las secciones claras ese mismo párrafo
explicativo va en gris, no en color. Que al pasar a fondo oscuro se
vuelva celeste rompe la lógica: un párrafo secundario debería leerse
igual de secundario en los dos fondos.

### Causa

Una sola línea en `styles/tokens.css`:

```css
[data-tono="oscuro"] {
  --texto-suave: var(--celeste);   /* ← acá */
}
```

`--texto-suave` es el token de texto secundario y lo usan **87 lugares**
del sitio. Al mapearlo al celeste, cualquier párrafo secundario que caiga
dentro de una sección oscura se tiñe.

### Alcance

Corregir el token arregla los 87 de una. Pero después hay que revisar a
mano los casos que **sí** deben quedar celestes, porque hoy están
tomando el color por accidente y no por decisión:

- El subtítulo / eyebrow ("NIVEL AVANZADO", "EL RECORRIDO", "SU MIRADA")
- Los puntitos de las listas — el texto del ítem no, solo el bullet

### A confirmar con el cliente

- **La duración** ("10 meses", debajo del título del curso): hoy sale
  celeste. En la lámina de marca no hay un caso equivalente. ¿Es
  destaque o es dato secundario?

### Referencia

Lámina de marca, versión oscura: título en blanco, párrafo en blanco, un
único párrafo celeste como destaque, bullets con punto celeste y texto
en claro cursiva.

---

## Etapa 2 — La duración cambia de lugar según el curso

**Síntoma:** en el Curso Inicial "9 meses" queda al lado del título; en
el Profesional "10 meses" cae debajo.

### Causa

`components/sections/BloquePartido.module.css`:

```css
.titulo {
  display: flex;
  flex-wrap: wrap;   /* ← acá */
}
```

La duración es un `<span>` dentro del título. Con `wrap`, se acomoda al
lado solo si entra. "CURSO PROFESIONAL" es más largo que "CURSO
INICIAL", así que empuja la duración a la línea siguiente. La posición
no es una decisión: es el largo del texto mandando.

Es el mismo caso del ícono de Instagram en /staff, que quedaba al lado
del nombre en César Llull y debajo en el resto.

### Cómo resolverlo

Elegir una posición fija y sostenerla, en vez de dejarla librada al
ancho. Dos caminos:

1. **Siempre debajo** — sacar el flex y que la duración sea su propia
   línea. Es lo más estable: no depende del nombre del curso ni del
   ancho de pantalla.
2. **Siempre al lado** — mantener el flex pero con `flex-wrap: nowrap`,
   achicando la duración lo necesario. Riesgoso en mobile.

Va la 1, salvo indicación contraria.

### Se cruza con la Etapa 1

`.duracion` usa `color: var(--texto-suave)`, el mismo token que en
oscuro se vuelve celeste. Al corregir el token, la duración deja de ser
celeste en las secciones oscuras y queda pareja con la versión clara.
Las dos cosas se arreglan juntas.

---

## Etapa 3 — Workshops: las tres fotos ✅ HECHO

David cargó `public/images/workshops/` con tres imágenes. Los nombres de
archivo **confirman qué talleres dictan**, que era un pendiente del
cliente:

| Archivo | Workshop |
| --- | --- |
| `01-Curso-edicion.jpg` | Curso de edición |
| `02-Fotografia-movil.jpg` | Fotografía móvil |
| `03 Fotografía para emprendedores.jpg` | Fotografía para emprendedores |

Coinciden con los tres del boceto. Hasta ahora solo estaba confirmado
"Fotografía para emprendedores"; los otros dos no se publicaban por no
tener confirmación. Ya se pueden publicar.

**Falta la descripción de cada uno** — David dijo que la armamos después.
También duración y modalidad, que siguen sin estar.

### Dos cosas a resolver al integrarlas

1. **Renombrar la tercera.** `03 Fotografía para emprendedores.jpg`
   tiene espacios y un acento. En Windows anda; en el servidor de Vercel
   (Linux) los acentos pueden normalizarse distinto y la imagen rompe.
   Mismo problema que ya tuvimos con la galería. Va como
   `03-fotografia-emprendedores.jpg`.

2. **Optimizar.** Pesan 2512 KB, 563 KB y 1942 KB. La primera y la
   tercera son inviables así. Mismo tratamiento que el resto: originales
   a `_originales/` (ignorado por git) y versiones servidas por
   `next/image`.

Después de eso, registrarlas en `content/imagenes.js` bajo la carpeta
`workshops/` y conectarlas a `content/workshops.js`.

---

### Cerrada el 28/08

Renombradas, optimizadas (2513→132 KB, 564→82 KB, 1943→94 KB),
registradas en `content/imagenes.js` y publicadas con la descripción que
mandó la escuela. La grilla pasó de dos a tres columnas: con tres
talleres, en dos el último quedaba huérfano.

---
