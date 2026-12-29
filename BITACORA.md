# Bitácora

Registro histórico del proyecto: qué se hizo, qué se rompió, por qué se rompió y
cómo se arregló. La idea es que nada se averigüe dos veces.

**Cómo se usa:** cada cambio con sustancia se anota en *Registro*, con fecha.
Cada bug se anota en *Bugs y correcciones* con su causa raíz, no solo con el
síntoma: el síntoma no sirve para reconocerlo la próxima vez. Las decisiones que
cierran una discusión van a *Decisiones*, así no se reabren solas.

---

## Etapas del rediseño

Arrancó el 2026-12-18. La escuela contrató una diseñadora y entregó el diseño
nuevo como una maqueta HTML. Se reorganiza el proyecto existente en vez de
arrancar de cero: la maqueta mantiene las mismas páginas, los mismos textos, la
misma tipografía y casi la misma paleta, así que `content/`, `lib/`, los
formularios y toda la maquinaria de SEO se conservan y se rehace la capa visual.

Todo el trabajo va en la rama `rediseno`. El estado anterior quedó en el tag
`v1-antes-del-rediseno`.

| # | Etapa | Estado |
|---|---|---|
| 0 | Rama y tag | hecha |
| 1 | Desarmar la maqueta en piezas legibles | hecha |
| 2 | Tokens, paleta y estilos base | hecha |
| 3 | Layout: navbar, pie, WhatsApp flotante | hecha |
| 4 | Home | hecha — las ocho piezas verificadas contra la maqueta |
| 5 | Cursos y sus tres fichas | **en curso** — /cursos hecha; faltan las dos fichas |
| 6 | Carrera, Workshops, Instituto | pendiente |
| 7 | Galería, Staff, Omar Perera | **en curso** — /galeria hecha; faltan Staff y el director |
| 8 | Contacto e inscripción | pendiente |
| 9 | Páginas sin diseño nuevo (FAQ, términos, privacidad, 404) | pendiente |
| 10 | Limpieza de código muerto y revisión final de SEO | pendiente |

### Cómo se corresponden las páginas

| Maqueta | Ruta del sitio |
|---|---|
| `home` | `/` |
| `cursos` | `/cursos` |
| `curso-inicial` | `/cursos/curso-inicial` |
| `curso-profesional` | `/cursos/curso-profesional` |
| `carrera` | `/carrera` |
| `workshops` | `/workshops` |
| `instituto` | `/instituto` |
| `galeria` | `/galeria` |
| `staff` | `/staff` |
| `omar` | `/director` |
| `contacto` | `/contacto` |

La maqueta no trae diseño para `/inscripcion/[curso]`,
`/preguntas-frecuentes`, `/terminos`, `/politica-de-privacidad` ni el 404. Esas
páginas se llevan a la estética nueva en la etapa 9.

---

## Registro

### 2026-12-18 — Etapa 0: rama y tag

- Tag `v1-antes-del-rediseno` sobre el último commit de `main` (`e7cde92`).
- Rama `rediseno` para todo el trabajo nuevo.

### 2026-12-18 — Etapa 1: desarmado de la maqueta

La entrega es `_diseno-nuevo/Pag fotoevolucion.html`: 12,5 MB en un solo
archivo. No es código de producción, es una maqueta. Cómo está hecha:

- **Una SPA con rutas por hash.** El `<body>` es solo `<div id="app"></div>`.
  Todo el marcado vive en bloques `<script type="text/x-tpl" id="tpl-NOMBRE">`
  y el enrutador los inyecta con `innerHTML` según `location.hash`
  (`#/cursos`, `#/omar/seccion`). Hay 11 plantillas, una por página.
- **Un `<style data-pg="NOMBRE">` por página**, más un `global.css` que es una
  capa de correcciones tardías llena de `!important`.
- **Un bloque de JS por página** (`js-home-0`, `js-cursos-1`, …), vanilla.
  **No usa ninguna librería**: ni GSAP ni Tailwind ni jQuery. Lo único externo
  es Google Fonts (Archivo 300/500/700/900).
- **203 imágenes incrustadas en base64**, que son 117 archivos distintos y el
  95% del peso.

Se desarmó en `_diseno-nuevo/extraido/`:

```
maqueta.html          el documento, ya liviano (2 KB)
css/global.css        la capa de correcciones con !important
css/<pagina>.css      un archivo por página
js/tpl-<pagina>.html  el marcado de cada página
js/js-<pagina>-N.js   el JS de cada página
js/enrutador.js       PAGES + el router por hash
js/arranque.js        arranque
img/<huella>.<ext>    las 117 imágenes, 5,2 MB en total
```

Las imágenes salen con el nombre puesto por su huella SHA-256 porque la maqueta
no les daba ninguno. Van tomando nombre real a medida que entran a `public/`.

Al repo va solo la parte de texto de la extracción. El HTML original y las
imágenes sueltas están en `.gitignore`: las imágenes entran recién cuando pasan
a `public/` optimizadas, y no tiene sentido tenerlas dos veces.

**La técnica de medidas de la maqueta.** El diseño está hecho sobre una base de
1920 px y escala con una unidad propia:

```css
--u: min(1px, .052083vw)   /* 1/1920 */
width: calc(var(--u) * 465)
```

Así, en 1920 px cada unidad vale exactamente 1 px y abajo de eso todo encoge en
proporción. Conviene conservarla: reproduce el diseño tal cual sin tener que
redondear medidas a ojo. Algunas páginas usan una variante con un ancho base
distinto (`--u: calc(var(--W)/1348)`, por ejemplo).

### 2026-12-18 — Etapa 2: tokens, paleta y estilos base

**Cómo se ve la maqueta sin leerla.** Chrome en modo headless saca una captura
por página, pasándole el hash de cada una:

```
chrome.exe --headless=new --hide-scrollbars --window-size=1600,14000
           --virtual-time-budget=6000 --screenshot=home.png
           "file:///…/Pag fotoevolucion.html#/home"
```

Con la ventana así de alta entra la página entera y además se disparan las
animaciones que esperan a que la sección aparezca en pantalla. **Tiene que ser
el HTML original**: la versión desarmada no corre, porque el enrutador lee las
plantillas del DOM con `getElementById` y al pasarlas a archivos externos
quedaron vacías.

**La paleta final**, la que de verdad aplican las once páginas:

| Token | Valor | Para qué |
|---|---|---|
| `--celeste` | `#47aee9` | el de siempre, sin cambios |
| `--tinta` | `#002337` | texto sobre claro y sobre el celeste |
| `--negro-hondo` | `#0d1013` | fondo de la portada |
| `--negro` | `#262b30` | franjas y páginas interiores, el de siempre |
| `--tarjeta` | `#49535d` | tarjetas sobre oscuro |
| `--blanco` | `#e8ecee` | superficie clara, el de siempre |
| `--blanco-puro` | `#fff` | texto sobre oscuro — **nuevo** |
| `--gris-claro` | `#d9d9d9` | títulos de sección sobre oscuro |

El sitio pasa a ser **oscuro por defecto**. Diez de las once páginas son
oscuras; `/cursos` es la única clara (`#e8ecee`, justo el blanco de siempre).
Por eso el marcador de excepción se da vuelta: antes `[data-tono="oscuro"]`
marcaba las franjas oscuras de un sitio claro, ahora `[data-tono="claro"]`
marca lo claro de un sitio oscuro.

**Lo que no cambia:** el celeste, el negro y el blanco de la identidad son los
mismos de siempre. El único tono nuevo de verdad es el blanco puro del texto.

**La unidad `--u`.** El diseño está dibujado sobre 1920 px y la diseñadora lo
dejó al 86% (lo resolvió con `zoom:.86` sobre títulos y botones, más un
`--u: min(.86px, .0448vw)`). Acá el 86% entra una sola vez, en la unidad, en
vez de arrastrarse como zoom. Una medida de Figma se escribe tal cual:
`width: calc(var(--u) * 465)`. El contenido mide 1437 de lienzo, que al 86% son
los 1236 px reales.

**Tipografía.** Archivo para todo, como antes. Dos cosas averiguadas acá, para
no volver a averiguarlas:

- La maqueta declara **Lexend** para el cuerpo, pero no la carga en ningún
  lado: el documento solo le pide Archivo a Google Fonts. Donde dice Lexend, la
  maqueta muestra Arial. La portada —la última página que la diseñadora ajustó
  contra Figma— corrige eso y pone Archivo también para el cuerpo. Se sigue esa
  corrección.
- La maqueta usa `font-stretch:125%` en los títulos, buscando la Archivo
  ancha. **No hace nada**, ni en la maqueta ni acá: ninguna de las dos carga el
  eje de ancho de la fuente. Se comprobó midiendo el mismo texto al 100% y al
  125% con nuestra `archivo-latin.woff2`: 468,8 px los dos. Así que lo que se
  ve en las capturas es Archivo normal, y no hay nada que replicar.

**Tokens transitorios.** Siete tokens del sistema viejo quedan declarados en un
bloque aparte porque los usan las páginas que todavía no se rehicieron (42 usos
en 20 archivos). Un `var()` sin valor no cae en un color por defecto: deja la
propiedad inválida. Se borran en la etapa 10.

### 2026-12-18 — Node y cómo se verifica ahora

Node no estaba instalado en la máquina. Se instaló el LTS con winget
(`winget install OpenJS.NodeJS.LTS`, quedó v26.15.1 con npm 11.21.3) y el
proyecto compila. Desde acá cada etapa se verifica contra el sitio real
corriendo en `localhost:3000`, con el mismo truco de capturas que se usó para
la maqueta.

### 2026-12-18 — Etapa 3: encabezado, pie y flotante

**Encabezado.** Píldora de vidrio flotante, más ancha que el contenido (1684
del lienzo contra 1437), con el menú en mayúsculas y el ítem activo en negrita
con subrayado celeste. Dos detalles que vale la pena conservar:

- El ítem activo pasa a peso 900, y en negrita ocupa más ancho: sin
  precaución, la barra entera se corre un par de píxeles al cambiar de página.
  Se evita con un pseudoelemento `::before` que repite la etiqueta en el peso
  grueso, invisible y con `height: 0`, reservando el ancho mayor de antemano.
- Contacto, el último ítem, va siempre en celeste y en negrita: es el llamado
  a la acción de la barra.

El botón de WhatsApp que la barra tenía a la derecha se fue: el diseño nuevo
no lo lleva ahí. El flotante se queda.

**Los dos tonos de la barra.** La barra flota por encima de todas las páginas
y vive fuera de ellas, así que no puede heredar el tono: lo consulta por la
ruta, en `lib/tono.js`. Sobre oscuro es vidrio claro; sobre `/contacto`, que es
la única página clara, es vidrio blanco con texto oscuro y el celeste un paso
más oscuro, que sobre blanco contrasta poco.

`/contacto` recibió su fondo claro en esta etapa, aunque su contenido se rehace
en la etapa 8: si no, la barra se veía clara sobre una página oscura.

**Pie.** Cuatro columnas como en el diseño: marca con las redes, navegación,
contacto con el horario debajo, y un mapa. El mapa se arma con las coordenadas
de `content/site.js`, no con el `embed` de la maqueta: ese apunta a Castelar
(ver más abajo).

**Logo del pie.** El lockup de letras tiene "FOTO" en celeste y "EVOLUCIÓN" en
casi negro, y sobre la franja oscura la segunda palabra desaparecía. El diseño
trae la versión entera en celeste; entró como `public/brand/logo-letras-claras.png`
y como variante `letrasClaras` del componente. Llega ya recortada al dibujo
(717×200 sin margen transparente), así que no lleva la corrección de margen que
necesitan las otras dos.

### 2026-12-18 — Etapa 4a: el hero de la portada

Las medidas salen del diseño: alto `clamp(560px, 47.5vw, 912px)`, los dos
botones con sus anchos exactos, y las cifras ancladas abajo a la izquierda en
escritorio, centradas debajo de los botones en mobile.

**Lo que se fue:**

- **La marquesina** de arriba ("Inscripciones 2027 | 52% OFF"). La promoción
  pasó a ser el botón celeste del hero. `components/sections/Marquee.js` se
  borró.
- **La rotación del hero.** Antes las tres fotos de `landing/` se turnaban con
  un fundido cada 6 segundos; el diseño usa una sola y quieta, la segunda —el
  tríptico de retratos—. `FondoHero.js` y `SEGUNDOS_HERO` se borraron. Las
  tres fotos siguen en el registro: cambiar cuál se ve es una línea.

**Lo que se sumó a `content/site.js`**, para que no quede escrito dentro de un
componente:

- `promocion`, con la etiqueta y el destino del botón celeste. Es donde se
  toca el porcentaje cuando la escuela lo cambie, y con la etiqueta vacía el
  botón desaparece.
- `alumnos: 6000`, la cifra del hero. Los años no están: se calculan solos.

**El rodillo de las cifras** quedó como componente aparte,
`components/ui/Contador.js`: una columna con todos los valores que se desplaza
de una sola vez, en vez de un número que se incrementa por temporizador. El
navegador lo resuelve en el compositor, así que no hay un repintado por cuadro.
Respeta `prefers-reduced-motion` mostrando el valor final de entrada.

---

## Lo que la maqueta aporta sobre los datos de la escuela

Dos cosas que conviene mirar antes de usarlas:

- **"1er piso por escalera".** La maqueta lo pone en el pie, junto a la
  dirección, y era justo el dato que teníamos como `PENDIENTE_CLIENTE`.
  **Confirmado por la escuela el 2026-12-18** y ya cargado: aparece en el pie,
  en Contacto, junto al mapa y en las preguntas frecuentes.
- **El mapa de la maqueta apunta a Castelar.** Su `iframe` lleva las
  coordenadas `-34.6494, -58.6531`, que son las del domicilio anterior; el pie
  del sitio usa las de Morón. El enlace "ver más opiniones", en cambio, sí
  tiene las de Morón. Es la misma inconsistencia ya conocida: la ficha de
  Google sigue registrada en la dirección vieja.

---

## Arquitectura, al 19/12/2026

Repasado con dos scripts, no de memoria: uno recorre los imports desde las
rutas del App Router y marca lo que no se alcanza; el otro busca
exportaciones que nadie importa.

**Sin uso, borrados:** `ObrasDelDirector`, `Disciplinas`,
`CarruselResenias`, `Resenia`, `Calificacion`, `BloquePartido` y sus
hojas de estilo, más `app/page.module.css`. Todos quedaron huérfanos al
rehacer la portada y /cursos. También se fueron `IconoGoogle` y los tres
ayudantes de la ficha de reseña anterior, y la lista `disciplinas`, que
alimentaba la tira "Aprender haciendo" de la /cursos vieja.

**Dejaron de exportarse** las que solo se usan dentro de su propio archivo:
`heroHome`, `staffRetratos`, `staffClaves`, `miniGalerias`,
`USAR_BOCETO`, `reseñasBoceto`, `MES_ANIVERSARIO`, `hayTrayectoria`.

**Quedan sin uso, a propósito:** `hayPreguntas`, `hayStaff` y
`temarioPorCurso`. Son guardas de contenido de tres páginas que todavía no
se rehicieron; se deciden cuando les toque, no antes.

**Los tokens transitorios siguen haciendo falta:** nueve hojas de estilo de
páginas sin rehacer los nombran. Se borran en la etapa 10, cuando no quede
ninguna.

Después de la limpieza, los trece rutas del sitio responden 200 y no queda
ningún archivo inalcanzable.

---

## Bugs y correcciones

Orden: el más reciente arriba.

### Tercera pasada de SEO: qué falta para que esté excelente

*2026-12-29.* Las dos pasadas anteriores buscaban errores. Esta buscaba
techo: qué se puede sumar. El resultado más útil es lo que **no** hay que
hacer, porque son dos caminos que parecían obvios y están cerrados.

**Los resultados enriquecidos de cursos no existen en español.** El sitio
declara `Course` completo —`provider`, `hasCourseInstance`, `offers`,
`courseMode`, `courseWorkload`, ubicación— y está bien declarado. Pero la
documentación de Google dice que el carrusel de cursos «is available in
English in all regions where Google Search is available». En español no
sale. Y el otro formato, *Course info*, Google lo dio de baja: sacó la
página de documentación en septiembre de 2025 con el motivo de que esos
tipos «are no longer shown in Google Search results».

**Las preguntas frecuentes tampoco.** Google restringió el resultado
enriquecido de FAQ a sitios de gobierno y salud en agosto de 2023, y
terminó de sacarlo en mayo de 2026.

El marcado de los dos se deja igual: no molesta, le sirve a Google para
entender de qué se trata el sitio, y si algún día lo reactivan ya está.
Lo que cambia es la expectativa: **no hay que esperar estrellas ni
acordeones en el resultado de búsqueda**, así que no tiene sentido
invertir tiempo en pulir ese marcado. El esfuerzo rinde en otro lado.

**Lo que sí se sumó, que es poco porque había poco para sumar:**

- **`logo` en los datos estructurados de la escuela.** Faltaba, y es
  distinto de `image`: `image` es lo que se muestra al compartir, `logo`
  es la marca que Google puede poner en el panel lateral cuando reconoce
  a la escuela como entidad. Va el isotipo, de 1400x1400, porque Google
  pide que el logo se lea recortado en cuadrado y el horizontal se corta.
- **Nombre accesible en los dos «Ver más» de la portada.** El texto
  visible no se toca, lo dice la maqueta. Pero quien navega salteando de
  enlace en enlace escuchaba «Ver más, Ver más» sin saber adónde iba
  ninguno. Un `aria-label` lo resuelve sin cambiar lo que se ve, y es el
  mismo recurso que usa la maqueta en el enlace a las opiniones.

**Dos cosas que medí porque parecían problemas y no lo eran:**

- **El 37% del HTML de la portada son listas de `srcset`**: 56 KB de 150.
  Suena mal hasta que se mide comprimido, que es como viaja: el HTML
  entero pesa **15,3 KB en brotli**, porque esas listas son texto
  repetitivo y se comprimen casi del todo. Verificado además que Vercel
  sirve brotli. No se toca `deviceSizes`: bajarlo degradaría las fotos de
  la galería en pantallas de alta densidad a cambio de nada.
- **Las fuentes parecían no precargarse.** Era mi medición: buscaba
  `as="font"` antes del `href` y están al revés. Se precargan las dos,
  con `display: swap` y métricas de respaldo ajustadas para que el
  cambio de fuente no mueva el texto.

**Lo que queda, y no es de código:** el contenido de /galeria son 91
palabras, /contacto 145 y /workshops 169. Para Google es poco. Y la
imagen que se ve al compartir cualquier página es el logo sobre negro;
siendo una escuela de fotografía, una foto real convertiría mejor, sobre
todo porque la escuela manda los enlaces por WhatsApp todo el tiempo.
Las dos cosas están anotadas en `PENDIENTES.md`; ninguna se hizo acá
porque son decisiones de contenido, no arreglos.

### La portada precargaba 383 KB de fotos que están abajo de todo

*2026-12-29.* Segunda pasada de la revisión de SEO, esta vez mirando
rendimiento. La portada emitía **16 `<link rel="preload" as="image">`**,
y catorce eran las fotos de las dos cintas de «Hecho en clase», que están
bien abajo en la página.

Medido: esas catorce pesan **383 KB a 640 px de ancho** y 567 a 1080. La
foto del encabezado, que es lo único que importa para el LCP, pesa **70
KB**. O sea que el navegador arrancaba pidiendo cinco veces y media el
peso de la imagen que define la primera pantalla, con la misma prioridad,
compitiéndole el ancho de banda.

**La causa no es de Next, es de React 19.** React precarga por su cuenta
cada imagen que se renderiza en el servidor sin diferir: emite un
`<link rel="preload">` por cada una. La cinta lleva `loading="eager"` a
propósito, porque son veintiocho imágenes en movimiento continuo y
diferirlas deja casillas vacías que se llenan de golpe a la vista. Así
que el `eager` tenía que quedarse.

**Primero creí que era el `priority` de Next y me equivoqué.** Fui a leer
`get-img-props.js` y ahí `meta.priority` sale del prop `priority`, que
estas imágenes no tienen, así que el `ImagePreload` de Next ni se
renderiza. La condición verdadera está en el propio React, en
`react-dom-server`: saltea el preload si ve `loading="lazy"` **o**
`fetchPriority="low"`. Vale la pena haber ido a buscarlo: si me quedaba
con la explicación de Next, el arreglo hubiera sido el correcto por el
motivo equivocado, y la próxima vez que pase no se reconoce.

**El arreglo son dos palabras:** `fetchPriority="low"` junto al
`loading="eager"`. React saltea el preload, pero las imágenes se siguen
pidiendo sin diferir, así que las casillas no quedan vacías. Los
preloads de la portada bajaron de 16 a 2 —el logo y el encabezado— y los
veintiocho `<img>` de las cintas siguen los veintiocho en `eager`, cero
en `lazy`.

No era un caso nuevo: `MosaicoGaleria` ya usaba este mismo par para las
dos fotos vecinas que precarga el visor.

**Y faltaba un tercer lugar, que apareció recién al medir producción.**
Las tres imágenes de la mascota del cierre de la portada —`cuerpo`,
`pupila` y `brillos`, 32 KB entre las tres— también se precargaban. Son
`<img>` pelados, no `next/image`, y React los precarga igual. Lo
importante es por qué no los había visto: **el servidor de desarrollo no
emite estos preloads**, así que midiendo en local daban 2 y en producción
5. Conviene recordarlo: para contar preloads, local miente.

### Cinco cosas del SEO, encontradas en la revisión del 29/12

*2026-12-29.* Repaso de SEO sobre el sitio ya terminado, midiendo el HTML
servido de las quince rutas en producción. Salieron cinco cosas, ninguna
grave, todas arregladas en el mismo pasada. Lo que las une es que
**ninguna se ve en pantalla**: son todas de lo que el sitio le dice a un
rastreador o a un lector de pantalla, que es lo que no se mira nunca.

**1. Dos `h1` con las palabras pegadas.** En /instituto el título se
extraía como «La escuelapor dentro», y en /carrera como «Carrerade
Fotografía». La causa es de JSX, no de HTML: cuando un `<br />` va solo
en su renglón, JSX descarta los espacios de los extremos de las líneas
vecinas y los dos textos quedan uno contra el otro. En pantalla no se
nota, porque el salto de línea separa igual. Lo nota cualquiera que lea
el texto sin interpretar el `<br>`: un buscador, un lector de pantalla,
el portapapeles. Se arregla con un `{" "}` antes del salto, que no ocupa
nada al final de un renglón. Había seis casos en total; los otros cuatro
son párrafos, en /contacto —dos—, en `ElegiTuPlan` y en el pie.

**2. Siete páginas se compartían con el título genérico.** Al pasar
/director, /carrera, /staff, /galeria, /workshops, /contacto o
/preguntas-frecuentes por WhatsApp, el recuadro decía «Foto Evolución |
Escuela de Fotografía en Morón», sin decir de qué era la página. El
layout raíz declaraba `openGraph.title` y `openGraph.description`, y Next
**hereda el bloque `openGraph` entero** cuando la página no lo declara.
Solo la portada y las fichas de curso lo declaraban. Sacándole esos dos
campos al layout, Next los completa con el `title` y la `description` de
cada página, que ya estaban bien escritos. Verificado en las seis rutas.

**3. Saltos de nivel en los títulos, en nueve de once páginas.** El pie
ponía sus tres títulos como `h4`. Como /contacto y /galeria terminan en
el `h1`, el documento saltaba de h1 a h4 de una. Pasaron a `h2`, que es
lo que corresponde: el pie cuelga del documento, no de la última sección.
El tamaño no cambió, lo fija `.titulo` y no la etiqueta. Había dos saltos
más adentro del contenido: el «Año 1 · Curso Inicial» de /carrera era
`h4` colgando de un `h2`, y los títulos de adentro de una respuesta del
FAQ estaban fijos en `h3`, lo que funcionaba en la portada —donde el
encabezado es `h2`— pero en /preguntas-frecuentes colgaban del `h1`. Ese
se arregló haciendo que el nivel se derive del encabezado de la sección.

**4. Un BreadcrumbList duplicado y roto.** /preguntas-frecuentes emitía
dos: el del componente `<Migas>`, como todas las páginas, y además uno
suelto de una llamada directa a `migas()` que había quedado arriba. El
suelto estaba incompleto: el tramo final iba sin `name`, que es
obligatorio. Se sacó la llamada suelta.

**5. Lo que no se tocó y queda como pregunta.** El `aggregateRating` de
los datos estructurados declara 4,9 con 153 opiniones, que es el dato
real de la ficha de Google. El problema no es el dato, es de dónde viene:
Google pide que las opiniones marcadas en un sitio se hayan recogido en
ese sitio, y estas se recogieron en Google Maps. Lo más probable es que
simplemente lo ignore. Queda anotado en `PENDIENTES.md`, sección 4, como
decisión del cliente: sacarlo y perder la chance de estrellas, o dejarlo
y asumir que puede no servir.

**Lo que estaba bien y no hizo falta tocar:** las quince rutas tienen un
solo `h1`, title y description propios —salvo /terminos e /inscripcion,
que son privadas a propósito—, canónicas correctas, ninguna imagen sin
`alt` entre 178, el sitemap con las 13 públicas, y datos estructurados
completos de escuela, cursos, FAQ, personas y listados. Los 32 `alt`
vacíos son decorativos o redundantes con el `aria-label` del botón que
los contiene, que es lo correcto.

### El botón de Instagram se quedaba solo en un renglón, en /staff móvil

*2026-12-27.* En pantalla angosta el escenario del staff era una fila
flexible, y ahí el botón de Instagram no tenía de dónde colgarse: salía
del flujo y se quedaba arriba de todo contra el margen derecho, con unos
sesenta píxeles de vacío al lado. Costaba alto y se leía como un botón
huérfano. Además la foto grande llevaba `max-width: 340px` y quedaba más
angosta que la fila de miniaturas de abajo, que llega hasta el borde.

**Arreglo:** el escenario pasa a ser una grilla de tres columnas, que es
lo que necesitan las miniaturas. La ficha y la foto grande ocupan el
renglón entero —así la foto mide exactamente lo mismo que las tres
miniaturas juntas— y **el botón comparte casilla con la foto**, apoyado
en su esquina superior derecha, como en pantalla ancha. Va a 38 px en
vez de 46, para guardar proporción con una foto que acá mide bastante
menos.

**Por qué grilla y no fila flexible:** compartir casilla es algo que la
grilla hace sola. Con flex habría que sacar el botón del flujo y
calcularle una posición que depende de dónde terminó la ficha, que es
justo lo que no se puede saber de antemano.

### Un tercio de la pantalla vacío, y un mapa que se dibujaba chico

*2026-12-27, etapas 2 y 3 del móvil.*

**El contenido usaba el 67,6% del ancho.** `.contenedor` mide
`min(var(--ancho), 100% - 48px)`, y `--ancho` vale `min(1236px, 67.6vw)`:
en un monitor es el ancho de contenido de la maqueta, pero en un
teléfono de 390 px son **264**. El `min()` estaba puesto para que el
contenido nunca llegue al borde, y terminaba haciendo lo contrario de lo
que hace falta en una pantalla chica. Se ve en el pie, donde el texto
entraba de a pocas palabras y el mapa medía 264 de 390.

El arreglo va en el contenedor y **no en `--ancho`**: de esa variable
sale también la unidad con la que el diseño mide todo lo demás, así que
tocarla movería el sitio entero. Abajo de 960 px el contenido pasa a
`min(100% - 32px, 680px)`.

**Y el carrusel de opiniones se iba por la derecha.** Para que la reseña
no saliera cortada le había puesto 96vw, pero su padre es el contenedor,
más angosto: con `margin-inline: auto` el navegador no tiene de dónde
sacar el hueco, apoya la caja contra el borde izquierdo del padre y la
deja asomando. Se centra a mano con
`margin-inline: calc(50% - min(48vw, 630px))`.

**El mapa del pie se dibujaba a 205 px adentro de un marco de 468.** El
marco medía bien; lo que salía chico era el mapa de Google adentro.

**Causa:** el alto del `iframe` salía de `flex: 1`, así que la caja
terminaba de resolverse después de que el mapa empezara a cargar y
Google dibujaba su lienzo con una medida vieja. **La prueba que lo
aisló:** en `/contacto` hay otro mapa, con la misma URL y el mismo
`loading="lazy"`, que se ve perfecto —y tiene el alto escrito—. Dos
marcos iguales en la misma página, uno bien y otro mal: la diferencia
estaba en cómo se resolvía la caja, no en la URL.

Antes de dar con eso probé mover el `filter` del `iframe` al contenedor,
sospechando de la rasterización aparte. No era: quedó igual, y se
deshizo.

**Arreglo:** el alto se escribe. En pantalla ancha vuelve el `flex: 1`,
que es lo que estira la columna del mapa hasta igualar a las otras tres.

### Cinco cosas que en un teléfono se veían mal, y una regla que se repite

*2026-12-27, etapas 2 a 6 del móvil.* El cliente mandó capturas. Lo que
había, medido:

- **La reseña salía cortada.** La tarjeta mide `min(400px, 78vw)` —304 px
  en un teléfono— y la caja que la recorta medía 240: el texto se
  perdía por los dos costados. La caja heredaba el ancho de contenido
  del sitio, `min(1236px, 67.6vw)`, que a 390 px deja 264. El diseño no
  la encierra ahí: su carrusel mide el 92% de la ventana. Ahora el
  nuestro mide el 96%.
- **La bajada de /cursos entraba de a tres palabras por renglón.** Su
  `max-width` salía de `calc(var(--u) * 660)`, que a 390 px vale 116. Es
  el mismo problema de la letra chica, aplicado al ancho: **todos** los
  anchos medidos con la unidad del lienzo colapsan en un teléfono. Hay
  cuarenta y tantos en el sitio; los demás estaban tapados por reglas de
  móvil que ya existían.
- **La galería se veía dentada.** Cada fila armaba su propia grilla de
  dos columnas, y la primera y la segunda traen tres fotos: quedaban dos
  arriba y una abajo con un hueco al lado. Ahora las filas desaparecen
  como caja —`display: contents`— y las ocho fotos del bloque caen en
  una sola grilla. En escritorio el reparto del diseño queda igual.
- **En /staff sobraban 32 px a la derecha.** Las miniaturas eran de 72 px
  fijos y entraban cuatro por renglón. Ahora se reparten el renglón en
  tres y llegan justo al borde.
- **Y el cambio de integrante saltaba.** `.retrato` anima `left`, `top`,
  `width` y `height`: en pantalla ancha cada foto viaja de un lugar a
  otro del plano y se mira bien, pero en móvil no hay plano —están en
  fila— y al cambiar, una pasa de miniatura a foto grande mientras el
  resto se reacomoda. Animar el tamaño ahí hace que todo salte. En móvil
  queda solo el desvanecido.

**El abanico de «Aprender haciendo» se rehízo para móvil.** Son cinco
fotos a lo ancho pensadas para un escenario de 1250 px: encogerlo dejaba
las de los costados en 47 px, y además hacía bajar archivos de 640 px
para dibujarlos en 47. Ahora muestra una sola foto del ancho de la
pantalla, con las mismas flechas redondas y el mismo rótulo sobre el
degradado. Las demás siguen en el documento, transparentes y en el mismo
lugar, así pasar de una a otra es un fundido y no un salto.

**La regla que se repitió tres veces en un día:** cuando un override de
móvil no hace efecto, es porque otra regla le gana. Dos formas:

1. *Más específica.* `.puntosLista` contra `.puntosLista li`; `.control`
   contra `.form input`. La de base gana aunque la otra esté en un
   `@media`, porque las consultas no suman especificidad.
2. *Más abajo en el mismo bloque.* Había un `.rol` y un
   `.foto figcaption` duplicados dentro del mismo `@media`, y el segundo
   ganaba. Los dos quedaron como código muerto hasta que se los buscó.

Lo primero que hay que mirar, entonces, no es el valor sino quién gana.

### El móvil era la maqueta de escritorio encogida

*2026-12-27, etapas 2 y 3 del móvil.* En un teléfono había textos de 3,9
y 4,2 px. Lo llamativo era que **no desbordaba nada**: el barrido de las
dieciséis páginas no encontró una sola barra horizontal.

**Causa:** las dos cosas son la misma. El diseño mide con `--u`, una
unidad proporcional al ancho del lienzo, y a 390 px vale 0,17 px. Todo
—letras, anchos, separaciones— se achica junto, así que el maquetado
entra perfecto en cualquier pantalla y es ilegible en casi todas. No
había un error puntual: faltaba el maquetado de móvil.

Hay un segundo caso con la misma forma: `font-size: min(Xvw, Ypx)`, que
pone techo pero no piso. A 390 px, `min(1.25vw, 24px)` da 4,9.

**Lo que no funcionó:** congelar la unidad con `--u: 1px` en el bloque de
móvil, que es lo que ya hacían carrera, instituto y workshops. De los
nueve módulos que faltaban, ninguno lo aguanta: todos tienen anchos o
grillas medidos con `--u` —`width: calc(var(--u) * 1200)`,
`grid-template-columns: calc(var(--u) * 741) calc(var(--u) * 611)`— que
con la unidad en 1px se van de pantalla. Hoy entran por accidente.

**Arreglo, módulo por módulo.** En el bloque del director, que era el
peor, las dos fotos de los costados pasaron de medirse con `--u` a
medirse en porcentaje de la composición: el 359 sobre 465 de la maqueta
es el 77%, el 186 es el 40%. Es la misma composición, sin depender del
ancho de la ventana. Y la composición se angosta al 72% para que las
dos, que asoman por fuera a propósito, tengan de dónde asomar sin
empujar la página.

**Una trampa que volvió a aparecer:** en la tarjeta de curso, el bloque
de móvil fijaba `.puntosLista` y la regla de base apuntaba a
`.puntosLista li`, que le gana por especificidad. Es el mismo tropiezo
del renglón de años en /carrera, del 26/12. Cuando un override de móvil
no hace efecto, lo primero que hay que mirar es si la regla de base es
más específica.

**Cómo se verificó que el escritorio no se movió:** todo lo nuevo vive
dentro de `@media (max-width: 60rem)`, así que no puede alcanzarlo; y la
huella de la portada a 1500 px, antes y después, dio **cero diferencias**.

### La portada bajaba 2 MB de fotos por fuera del optimizador

*2026-12-27, etapa 1 del móvil.* Medida en producción con la caché
apagada, la portada pesaba **2406 KB**, de los cuales 2014 KB eran 28
imágenes servidas crudas: sin achicar, sin AVIF, el mismo archivo para
un teléfono que para un monitor. A 1,5 Mbps, 12,5 segundos.

**Causa:** cuatro lugares esquivaban `next/image`, cada uno por su
motivo, y ninguno estaba mal a propósito.

- Las miniaturas de las reseñas eran `<img>` a mano. Miden 84 px y
  bajaban el archivo entero: `naty-3.jpg` son 1100x733 y 117 KB.
- La cinta de «Hecho en clase» también, con un comentario que explicaba
  por qué: diferir veintiocho imágenes en movimiento deja casillas
  vacías. Era cierto, pero el problema era la carga diferida, no el
  optimizador: con `loading="eager"` se consiguen las dos cosas.
- Los fondos de la rueda de beneficios. **Y estos no se ven nunca en un
  teléfono:** la hoja los tiene en `display: none` por debajo de 961 px.
  Pero el navegador baja igual cualquier `<img>` que esté en el
  documento, lo vea o no —es el mismo mecanismo que usa la galería para
  adelantar el bloque siguiente—, así que eran 370 KB tirados.
- El fondo de «Elegí tu plan» era un `background-image` de CSS, y por
  ahí no pasa el optimizador. 279 KB, el archivo más pesado del sitio.

Aparte, `app/icon.png` eran 512x512 y 85 KB para dibujar el icono de la
pestaña. Comprimirlo no servía: con paleta baja a 54 KB pero el degradado
del logo se escalona (RMSE 5,3 sobre 255, el peor píxel a 102).

**Arreglo:** las tres primeras a `next/image` con su `sizes` real —84 px
las miniaturas, `clamp(130px, 17vw, 480px)` la cinta, 56vw los fondos—;
los fondos de la rueda además solo se dibujan cuando la rueda existe,
mirando el `matchMedia` del mismo corte que usa la hoja; y el fondo de
los planes pasa de pseudoelemento a elemento, con el fundido todavía en
`::after`. El icono se partió en dos: `icon.png` de 64x64 y 3,2 KB para
la pestaña, y el de 512 pasa a `icon1.png`, que el navegador solo pide
si lo necesita.

**Resultado:** la portada en un teléfono pasa de **2406 a 579 KB**, de
12,5 a 3,0 segundos. En escritorio queda en 749 KB.

**Cómo se comprobó que no se rompió nada:** una huella de la página
—tag, clase, rectángulo y tamaño de letra de cada elemento— tomada antes
y después, en escritorio y en móvil. Primero hay que medir dos veces sin
tocar nada para saber cuánto ruido tiene: la rueda se posiciona por JS y
se mueve uno o dos píxeles entre corridas. Con eso descontado, las únicas
diferencias fueron las buscadas: cinco `<img>` menos en móvil y el fondo
de los planes, que ahora es un elemento.

**La regla:** `display: none` no evita una descarga. Si algo no se usa en
una pantalla, no tiene que estar en el documento.

### Las flechas del carrusel de opiniones caían encima de las reseñas

*2026-12-26, portada.* Los dos círculos con `‹` y `›` quedaban apoyados
sobre las tarjetas laterales, tapando texto. Lo vio el cliente.

**Causa:** el diseño las pone a 6 px de adentro del carrusel
(`.sa.prev{left:6px}`), y ahí es justo donde se ve la tarjeta de al lado.
**No es un error de la copia: la maqueta hace exactamente lo mismo.**
Medido a 1484 px de ventana, en las dos: el carrusel va de x=252 a 1232,
la tarjeta de la izquierda se ve recortada desde x=252, y el círculo cae
entre 258 y 298. Encima, en los dos.

Abajo de 700 px el diseño las manda debajo de las tarjetas, pero tampoco
alcanza: les deja 26 px de hueco para un círculo de 40.

**Arreglo, apartándose del diseño:** las flechas se corren al margen
libre que queda afuera del carrusel (`left: -52px` / `right: -52px`). Ese
margen nunca baja de 120 px en las pantallas donde van al costado, porque
el contenido mide `min(1236px, 67.6vw)`. Para que no las recorte, el
`overflow: hidden` pasó de la pila a la celda: las tarjetas se siguen
recortando igual y las flechas, que son hermanas de la celda, quedan
afuera. Y en pantallas angostas el hueco de abajo se lo hace la celda con
un `margin-bottom`, no el relleno de la pila: el relleno se lo pisa la
regla de pantallas bajas, que lo baja a 18 px.

**Verificado** en once anchos de 1484 a 400: cero píxeles de tarjeta
debajo de cada flecha. Antes eran los 40 del círculo entero, en todos.

**La trampa de medir esto:** `elementFromPoint` decía que debajo de la
flecha no había ninguna tarjeta, y era mentira. Las tarjetas llevan
`pointer-events: none` en pantallas grandes, así que el pulsado las
atraviesa. Para saber si dos cosas se tapan hay que cruzar rectángulos
—recortados por quien recorta—, no preguntarle al pulsado.

### La galería pedía el doble de foto de la que entraba en pantalla

*2026-12-26, galería.* Pasar de una foto a otra se sentía lento aunque la
precarga estuviera puesta. Medido en producción, con la red a 1,5 Mbps y
apretando la flecha cada 150 ms: once de veintitrés saltos esperaban más de
350 ms, el peor 2,3 segundos, y en todo ese rato el marco estaba vacío.

**Causa, la primera:** el `sizes` de la foto ampliada decía
`min(90vw, 1280px)` para todas. Pero el marco mide
`min(90vw, 1280px, 86vh * proporción)`, y en casi todas manda el alto de la
pantalla: una vertical ocupa 554 px de ancho, no 1280. El navegador pedía
1920 px para dibujar 554. Para las panorámicas, que sí llegan al tope de
1280, el problema era otro: la escala de anchos de Next salta de 1200 a
1920, así que tampoco había un escalón que les sirviera.

**Causa, la segunda:** mientras bajaba la grande no se veía nada. El marco
quedaba vacío, y eso hace que 300 ms se sientan como un segundo.

**Arreglo:** el `sizes` se arma por foto, con su proporción adentro —el
atributo acepta `min()` y `calc()` con unidades de pantalla, comprobado—,
y se sumó el escalón 1280 a `deviceSizes`. Las veinticuatro pasaron de
2405 KB a 985 KB, de 100 KB de promedio a 41, sin tocar los archivos: ahora
cada pantalla pide entre 1,00x y 1,16x de lo que dibuja, y una pantalla de
alta densidad sigue pidiendo el doble, como corresponde. Comparadas pixel a
pixel contra lo que se bajaba antes, la diferencia en pantalla es de 2 a 5
sobre 255.

Y debajo de la grande va una capa que se ve al instante: la del mosaico
—que para las fotos ya pedidas está en la caché y no cuesta nada— o, si el
mosaico todavía no llegó a esa foto, el borroneado de doce píxeles que
viaja dentro de la página. La grande entra encima recién cuando terminó de
bajar. Las vecinas que se precargan van en `fetchPriority="low"` para no
robarle ancho de banda a la que se está mirando.

**Resultado, mismas condiciones:** siempre hay algo en pantalla antes de los
26 ms, y la nítida llega en 289 ms de promedio contra los 847 del peor caso.

**La regla:** un `sizes` que no mira el alto de la pantalla miente en toda
galería donde la foto entra a lo alto. Y antes de bajar la calidad conviene
revisar si no se estaba pidiendo de más.

### La foto anterior se quedaba pintada en un marco que ya no era el suyo

*2026-12-26, galería.* Al pasar de una foto a otra con las flechas, la que
se venía mirando quedaba un momento encogida adentro del marco, con franjas
al costado o arriba y abajo: se veía cortada.

**Causa:** el marco toma la proporción de la foto abierta —`--proporcion`,
que es lo que arregló el reborde—, y esa proporción cambiaba en el acto, en
cuanto se apretaba la flecha. Pero el navegador sigue pintando la foto vieja
hasta que la nueva termina de bajar. En esa ventana, el marco ya tenía la
forma de la que viene y adentro todavía estaba la anterior, que con
`object-fit: contain` se encoge para entrar. Medido con la red a 3 Mbps: la
ventana duraba unos 360 ms contra el servidor local, y en una conexión de
verdad son segundos.

**Arreglo:** dos cosas. El marco se guía por la foto que de verdad está en
pantalla —estado `pintada`, que se actualiza en el `onLoad` de la imagen—,
así que no cambia de forma hasta que hay con qué llenarlo. Y las dos vecinas
se bajan mientras se mira una, pidiendo exactamente la misma URL que va a
pedir la lupa: para cuando aprietan la flecha, ya están en la caché y el
cambio es inmediato. Verificado: con la primera abierta, el navegador ya
pidió la 24 y la 02 a `w=1920&q=92`, y el segundo salto sale sin espera.

**La regla:** cuando una medida del CSS sale de los datos de una imagen, esa
medida tiene que seguir a la imagen que está pintada, no a la que se pidió.
Son dos cosas distintas y el navegador no las cambia al mismo tiempo.

### Un regex de limpieza se comió un archivo entero

*2026-12-19, etapa 10.* Al sacar tres funciones muertas de
`content/reviews.js`, el archivo quedó en dos líneas: se fueron también las
ocho reseñas. En pantalla no se notó enseguida, porque sin reseñas el bloque
simplemente no se dibuja y la página sigue devolviendo 200.

**Causa:** el patrón empezaba por un comentario opcional y terminaba en el
primer `\n}\n`, pero con `[\s\S]*?` en el medio y la bandera `m`
enganchó desde mucho antes de lo que yo creía.

**Arreglo:** restaurar del commit anterior y borrar por número de línea,
después de mirar el archivo. **La regla:** para sacar un bloque de código, se
ubican sus límites leyendo el archivo y se borra por línea. Un regex con
`[\s\S]*?` sobre un archivo entero es una tijera sin filo.

**Y la que vale más:** después de una limpieza no alcanza con que las rutas
devuelvan 200. Hay que mirar que el contenido siga ahí. Un bloque vacío se
ve igual que un bloque que no existe.

### Rehacer una página se llevó puesto su SEO

*2026-12-19, etapa 10.* Al reescribir /cursos con el diseño nuevo desapareció
su `ItemList` de cursos, se perdió el `BreadcrumbList` y el título bajó de
"Cursos de Fotografía en Morón" a "Cursos de Fotografía". Lo mismo con el
`BreadcrumbList` de /galeria.

**Causa:** el diseño no dibuja migas de pan, así que al copiarlo saqué el
componente `Migas` — sin ver que además de la miga visible emite el
`BreadcrumbList`, que es lo que hace que en Google aparezca
"fotoevolucion.com.ar › cursos" en vez de la URL cruda. Y la metadata la
reescribí de memoria en vez de conservar la que ya estaba afinada.

**Arreglo:** `<Migas>` sin `visible` no dibuja nada y deja solo el dato.
Restaurados los dos, más el título y la descripción originales.

**La regla, para las ocho páginas que faltan:** antes de reemplazar una
página, mirar qué se lleva puesto. La lista a revisar en cada una es:
`metadata` (título, descripción, canónica), `<Migas>`, `<DatosEstructurados>`
y los enlaces internos del cuerpo. Nada de eso lo dibuja el diseño, y por eso
es justo lo que se pierde sin que se note.

### Escalón entre las opiniones y "Elegí tu plan"

*2026-12-18, etapa 5.* En la juntura de las dos secciones se veía una línea
horizontal marcada: la de arriba termina en el gris de las franjas y la de
abajo empieza en negro.

**Causa, y vale la pena por lo que enseña:** la maqueta tiene el mismo
escalón, y es un descuido suyo. La diseñadora había escrito el arreglo —hay
un comentario que dice "Fundido de negro a #262B30 entre las opiniones y
Elegí tu plan", con su `::before` de 170 px—, y más abajo, en el mismo
archivo, reusó ese mismo `::before` para poner la foto grupal. La segunda
regla pisó a la primera y el fundido se perdió.

**Arreglo:** restaurarlo como ella lo quería, pero apilado en el `::after`
en vez de pelearse por el `::before`.

**La regla:** cuando la maqueta tiene algo que se ve mal, antes de copiarlo
conviene buscar si en su propio CSS hay un intento anterior de arreglarlo.
Si lo hay, la intención del diseño es esa, no lo que quedó.

### La tipografía propia declaraba otras métricas que la del diseño

*2026-12-19.* El subrayado del menú seguía cayendo entre 1 y 1,8 px más abajo
que en el diseño, en los cuatro anchos de ventana que se probaron, aunque el
`bottom` del pseudoelemento ya fuera el mismo.

**Causa:** la maqueta pide Archivo a Google Fonts y nosotros servimos la misma
Archivo, subconjunta, desde `/public/fonts`. Mismo dibujo, **otras métricas**:
sobre un cuerpo de 15,43 px, la de Google declara una línea de 22 px con la base
a 17, y la nuestra una línea de 17 con la base a 14. El subconjunto quedó con
las medidas tipográficas (`sTypo…`) en vez de las de ventana.

Eso mueve el medio-interlineado: dos cajas del mismo alto terminan con la letra
a distinta altura. Y el subrayado se cuelga del **pie de la caja**, así que
quedaba más lejos del texto.

**Arreglo:** `ascent-override: 110.4%`, `descent-override: 30.5%` y
`line-gap-override: 0%` en `app/fuentes.js`. Los porcentajes se despejaron
midiendo la maqueta a 1484, 1920, 1200 y 1024 px y buscando el único par que
reproduce los cuatro, redondeos de Chrome incluidos. Después del cambio, la caja,
la línea de base y la distancia al subrayado coinciden **exactamente** en los
cuatro anchos, y se pudo sacar el `line-height: 1.43` que el menú tenía como
parche.

**El detalle que conviene recordar:** la Archivo de Google **no declara las
mismas métricas en todos los pesos**. El Black da una línea de 1,43 veces el
cuerpo y el Bold de 1,09. Los `override` están calzados sobre el Black, que es
el que manda en títulos y en el ítem activo del menú; donde el diseño deja
`line-height: normal` sobre otro peso hay que escribir el número a mano, como en
`.nivel` de `FichaFormacion.module.css`.

### Medir la caja del texto no sirve para ubicar un subrayado

*2026-12-19.* Buscando ese píxel, dos intentos de medición dieron resultados
tranquilizadores y falsos: primero las cajas daban el mismo alto, y después el
cálculo del pie de la letra con las métricas del `<canvas>` decía que nuestro
subrayado estaba **más cerca** del texto, cuando a simple vista estaba más
lejos.

**Por qué fallaban:** la caja de la línea no dice dónde quedó la letra adentro.
Y `measureText` informa lo que la tipografía declara, que no es necesariamente
lo que el navegador usó para repartir el interlineado.

**Cómo se mide bien —el truco del testigo—:** se mete dentro del elemento un
`<span style="display:inline-block;width:0;height:0">`. Un inline-block vacío se
alinea por su borde de abajo con la **línea de base** del renglón, así que su
`getBoundingClientRect().bottom` es la base, medida por el propio motor de
maquetado. Se lee, se saca el span, y se compara contra el subrayado. Fue la
primera medición que coincidió con lo que se veía.

### El marco del logo le comía un píxel a la última letra

*2026-12-19.* La "N" de EVOLUCIÓN salía cortada en la barra.

**Causa:** los PNG viejos del cliente traen aire transparente alrededor, así que
el logo va dentro de un marco con `overflow: hidden` y un ancho calculado como
`alto × proporción`. Pero las dos variantes del diseño nuevo llegan ya
recortadas al dibujo, y ahí el marco sobra: Next sirve el PNG redimensionado, y
el tamaño que genera no mantiene la proporción al decimal, así que la imagen
termina **0,9 px más ancha** que la cuenta del marco y el recorte se la come.

**Arreglo:** `width: max-content` y `overflow: visible` para `horizontalClaro` y
`letrasClaras`. El marco mide lo que mida el dibujo y no lo toca.

**De paso:** faltaba el `margin-left: clamp(12px, 1.6vw, 30px)` que el diseño le
pone al logo dentro de la píldora. Sin él arrancaba pegado al relleno de la
barra, entre 16 y 30 px a la izquierda de donde va.

### El subrayado del menú caía un píxel más abajo que en el diseño

*2026-12-19.* En las páginas interiores, la raya celeste del ítem activo
quedaba un píxel por debajo de la del diseño.

**Causa:** la regla general del subrayado lo cuelga a 7 px del pie del texto, y
esa es la única que yo tenía. Pero cada hoja de página interior agrega una regla
propia, `.menu a.on::after { bottom: -6px }`, que sube un píxel el del ítem
activo —no el del hover—. La hoja de la portada no la tiene.

**Arreglo:** `-6px` para el activo, con `-7px` solo bajo `.portada`.

**Lo que apareció midiendo:** la misma pasada mostró que el ítem **no** activo
va en blanco pleno en la portada y en blanco al 70 % en las otras diez. Yo tenía
el 70 % en todas, así que en la portada los enlaces salían grises.

Con el fondo de la píldora, ya son **tres** diferencias entre la barra de la
portada y la de las otras diez páginas, todas en el mismo sentido: la hoja de la
portada es la primera que escribió la diseñadora y quedó sin los ajustes
posteriores. Copiado tal cual y anotado en `PENDIENTES.md` para consultarlo.

**La regla:** cuando una diferencia es de un píxel, no se la corrige a ojo. Se
mide la propiedad en las once rutas de la maqueta y se mira si el patrón se
repite. Acá el patrón apareció tres veces y explicó también algo que no estaba
buscando.

### El hero salía con un tinte marrón que el diseño no tiene

*2026-12-19.* El fondo del hero se veía cálido, amarronado, contra el negro
neutro del diseño.

**Causa:** el mismo patrón que el escalón entre las opiniones y los planes. La
hoja de la portada define el fondo del hero **dos veces**. La primera suma, al
velo negro, tres focos radiales cálidos (`#6b4a2c55`, `#7d7d7d44`, `#8a6a5a55`).
Doscientas líneas más abajo la diseñadora vuelve a escribir la propiedad
`background` entera —velo, foto y color de respaldo— y con eso **borra los tres
focos**. Yo copié la primera versión.

**Arreglo:** el velo y nada más. El `::before` del hero pasó de cuatro capas a
un `background-color: rgba(0,0,0,.56)`.

**La regla, otra vez:** no alcanza con leer la regla que define algo; hay que
buscar si más abajo alguien la reescribe entera. Medir, no leer.

### La barra de navegación no se daba vuelta sobre las franjas claras

*2026-12-19.* Yo había resuelto el tono de la barra por ruta, con una lista de
rutas claras en `lib/tono.js`. El diseño no hace eso.

**Causa:** el diseño **mide**. Un script suyo sondea, en cada cuadro de scroll,
cinco puntos repartidos a lo ancho de la barra sobre la línea que le pasa por el
centro; de cada punto saca la luminancia de lo que hay detrás, y si tres de los
cinco pasan de 0,62 le pone `nav-lt` al `<body>`. Las fotos cuentan como
oscuras. Con la decisión por ruta, la barra quedaba en vidrio oscuro sobre la
franja clara del director, donde no se lee.

**Arreglo:** `components/layout/usarBarraClara.js`, con los mismos cinco puntos,
el mismo umbral y el mismo criterio de tres de cinco. La ruta quedó solo como
valor de arranque, para que la primera pintura de `/contacto` no parpadee.

**Cómo se verificó:** la sonda del banco corre el algoritmo del diseño sobre los
dos documentos y los compara punto por punto. Sobre la franja del director los
dos dicen "debería ponerse clara" en los cinco puntos, y el sitio la pone.

### El script de la barra no se dispara en Chrome headless

*2026-12-19.* La maqueta nunca mostraba la barra clara al medirla, aunque su
propio algoritmo, corrido desde afuera sobre su documento, decía que sí.

**Causa:** no está averiguada del todo, pero es del banco, no del diseño: la
barra decide su color dentro de un `requestAnimationFrame` posterior al scroll,
y la captura se toma sin esperarlo.

**Arreglo:** en `public/_foto.html`, después de llevar la página a destino, se
la empuja un píxel cada 400 ms durante cinco segundos. Con eso la barra alcanza
a repintarse y la foto sale con el color bueno.

**La regla:** una medición que dice "no pasa nada" puede ser una medición que
llegó temprano. Antes de creerle, hay que correr el algoritmo a mano sobre el
mismo documento y ver si los dos coinciden.

### El cuerpo del sitio heredaba 15,4 px donde el diseño hereda 16

*2026-12-19.* Todo lo que no declaraba su tamaño salía un 3,5 % más chico que en
el diseño, y cada medida escrita en `em` se corría con él.

**Causa:** yo le había puesto `font-size: var(--t-cuerpo)` al `body`. Ese token
es un `clamp(15px, 1.04vw, 20px)`, que a 1484 px de ancho da 15,43. El diseño no
le pone ningún tamaño al cuerpo: deja los 16 px del navegador y escribe el
tamaño en cada pieza.

**Arreglo:** sacarlo. Después del cambio, el encabezado y la píldora pasaron de
14 y 19 coincidencias sobre 21 a 21 sobre 21.

### La barra de la portada no es la misma que la del resto del sitio

*2026-12-19.* Medido, no deducido: en la portada la píldora es un negro sólido
al 80 % con desenfoque de 8 px y sin sombra; en las otras diez páginas es vidrio
translúcido, con desenfoque de 18 px, saturación 1,6 y sombra.

**Por qué:** la hoja de la portada es la primera que escribió la diseñadora y
quedó con la píldora original. Las páginas que hizo después usan la nueva. No
hay nada que las unifique.

**Qué se hizo:** copiarlo tal cual, con la clase `.portada` en el encabezado. Es
una inconsistencia que el visitante puede ver —la barra cambia de aspecto al
pasar de la portada a cualquier otra página— y está avisada al cliente.

### Las opiniones quedaban pegadas al pie de la pantalla

*2026-12-18, etapa 5.* Con la rueda ya retirada, el bloque de opiniones
quedaba abajo de todo y arriba sobraba media pantalla vacía.

**Causa:** el diseño las ancla con `bottom: 24px` dentro del bloque
pegajoso. Tiene sentido mientras suben, pero cuando terminan de entrar la
rueda ya se desvaneció **en el centro**, así que la vista tiene que saltar
del medio al pie.

**Arreglo:** el bloque ocupa toda la caja y su contenido va centrado, en el
mismo lugar donde estaba la rueda. La entrada sigue viniendo desde abajo.
Otra diferencia deliberada con la maqueta.

### Las flechas de las opiniones estaban abajo y sobraba espacio

*2026-12-18, etapa 5.* Las dos flechas aparecían juntas debajo de las
tarjetas, pisando el borde de la del medio, y entre ellas y "Ver más
opiniones" quedaba un hueco grande.

**Causa:** del CSS de la maqueta tomé las reglas equivocadas. Las flechas van
**a los costados**, a media altura; abajo y juntas es la variante para
pantallas de menos de 700 px, y está dentro de su `@media`. El margen
inferior de 64 px que dejaba el hueco también es de ahí: existe justamente
para hacerles lugar a las flechas cuando bajan.

Lo mismo pasaba con el corrimiento de las tarjetas laterales: 106% y escala
0,88 es lo normal, 100% y 0,86 es la variante angosta.

**Arreglo:** cada regla en su media query. La regla general que queda: al
copiar del CSS de la maqueta, mirar siempre dentro de qué `@media` está la
declaración, no solo cuál es la última que aparece.

### La sección siguiente se montaba sobre las opiniones

*2026-12-18, etapa 5.* Las tarjetas de opiniones se veían cortadas por abajo,
con "Elegí tu plan" empezando sobre ellas.

**Causa:** la sección de beneficios lleva un margen negativo arriba y abajo
para descontar el aire que le sobra a la rueda dentro del bloque pegajoso. El
de abajo es un error de arrastre: ese aire no está vacío, ahí entran las
opiniones. El margen negativo subía la sección siguiente 220 px y se las
comía.

**Arreglo:** sacar el margen negativo de abajo y dejar solo el de arriba, que
es el que cierra el hueco con el hero. Es una diferencia deliberada con la
maqueta, anotada en el CSS.

### Entre los beneficios y las opiniones quedaba la pantalla vacía

*2026-12-18, etapa 5.* Scrolleando, después de la rueda había un tramo largo
sin nada: la rueda ya se había ido y las opiniones no habían llegado.

**Causa:** la maqueta encadena los dos movimientos —la rueda se desvanece
entre el 0 y el 50% del último tramo, las opiniones entran entre el 50 y el
100%—, y en el medio no hay nada en pantalla. Con el recorrido que ocupa ese
tramo, el hueco son cientos de píxeles de scroll.

**Arreglo:** que se pisen. La rueda se va a lo largo del 60% y las opiniones
entran desde el 15% hasta el 75%, así siempre hay algo a la vista y además
quedan completas antes del final del recorrido, no en el último píxel. Es
otra diferencia deliberada con la maqueta.

### El fondo de las páginas interiores era el negro de la portada

*2026-12-18, etapa 5.* Comparando /galeria contra la maqueta, el fondo de la
página se veía bastante más oscuro.

**Causa:** `--fondo` apuntaba a `--negro-hondo` (#0d1013), que es el de la
portada. Las nueve páginas interiores van sobre #262b30; la portada usa el
hondo solo en algunas de sus secciones, y cada una lo declara por su cuenta.

**Arreglo:** `--fondo: var(--negro)`. Vale como regla para lo que viene: el
color de una página no se deduce de la portada.

### Las opiniones de Google las cortaba la sección siguiente

*2026-12-18, etapa 4.* En la portada, las tarjetas de opiniones aparecían
cortadas por la mitad justo donde empieza "Elegí tu plan".

**Causa:** seguía puesto el carrusel viejo, que pone las tarjetas en fila y
crece con su contenido. En el diseño, las opiniones viven dentro del bloque
pegajoso de los beneficios, que mide una pantalla y recorta lo que sobra: una
fila de tarjetas altas no entra.

**Arreglo:** el carrusel del diseño, con tres tarjetas apiladas en la misma
celda de una grilla y movidas con `transform`. Así el alto del bloque es el
de la más alta y no cambia al girar. Vale la regla: dentro de un bloque de
alto fijo, lo que se mueva tiene que moverse por `transform`, no por flujo.

### El desplazamiento no llegaba a destino en las capturas

*2026-12-18, etapa 5.* El comparador scrolleaba las dos páginas al mismo
punto y las dos se quedaban cortas.

**Causa:** `html { scroll-behavior: smooth }`. Cada `scrollTo` arrancaba
una animación y, como el comparador insiste cada 120 ms, la reiniciaba antes
de que terminara. Nunca llegaba.

**Arreglo:** `scrollTo({ top, behavior: "instant" })`.

### El banco de medición, y por qué hizo falta

*2026-12-18, etapa 4.* La primera versión de la portada se armó leyendo el CSS
de la maqueta y mirando capturas. Quedó parecida y mal: la navegación, los
títulos y los botones un 16% más grandes, la rueda a todo el ancho en vez del
82%, el contenido 48 px más angosto, faltando el degradé de fondo, el fundido
bajo el hero y el latido del botón, con los íconos nuestros en lugar de los de
la diseñadora, y con la sección de beneficios tapando el final del hero.

**Causa:** leer el CSS no alcanza. La maqueta tiene capas de correcciones
encimadas —hay propiedades declaradas cinco veces, y lo que vale es la última
que gana por especificidad—, así que lo único confiable es **medir lo que el
navegador termina aplicando**.

**Arreglo, y la herramienta que queda:** `public/_medidor.html` carga la
maqueta y el sitio en dos marcos del mismo tamaño, del mismo origen, y compara
pieza por pieza las medidas computadas; `public/_comparar.html` los pone uno
sobre otro al mismo desplazamiento para mirarlos. Los dos están en
`.gitignore` junto con la copia de la maqueta que sirven.

Para que un marco pueda cargar al otro hizo falta sumarle `'self'` a
`frame-src` en el CSP, **solo en desarrollo**: el sitio publicado no enmarca
ninguna página propia.

Al cerrar la etapa, 43 de las 55 piezas medidas coinciden exactamente. Las que
no, por qué: tres son texto distinto —el orden de los beneficios, que está
pendiente con la escuela, y las tildes que les agregamos a dos frases—, cuatro
son décimas de píxel, y dos se mueven solas porque el botón late y las fotos
del director flotan.

### Lo que el 86% enseñó

El diseño está dibujado sobre 1920 px y se muestra al 86%. El primer intento
metió ese factor dentro de la unidad `--u`. **No funciona:** las tipografías
del diseño se declaran con `clamp(…vw…)`, y un `clamp` en `vw` se
resuelve contra el ancho de la ventana sin pasar por ninguna variable. Las
cajas quedaron al 86% y los textos al 100%.

La maqueta lo resuelve con `zoom: .86` sobre los títulos, la bajada del hero
y los botones —y solo sobre eso—, que es lo único que alcanza a cajas y
tipografías por igual. Ahora va así, y `--u` es lo que siempre debió ser:
1/1920 del lienzo, usada solo donde la maqueta la usa.

### Todo el sitio quedó un 16% más grande que el diseño

*2026-12-18, etapa 4.* La navegación, los títulos, los botones y el panel de
la rueda se veían claramente más grandes que en la maqueta.

**Causa:** el diseño está dibujado sobre un lienzo de 1920 px y se muestra al
**86%**. Ese 86% lo metí adentro de la unidad `--u` dando por hecho que con eso
quedaba aplicado en todos lados. No es así: las tipografías del diseño se
declaran con `clamp(…vw…)`, y un `clamp` en `vw` se resuelve contra el ancho de
la ventana sin pasar por `--u` ni por ninguna variable. O sea que las medidas
sí entraron al 86% y los textos no.

**Arreglo:** pendiente. El 86% tiene que aplicarse también a la escala
tipográfica. Los valores contra los que comprobarlo están medidos en
`_diseno-nuevo/MEDIDAS.md`.

**La lección, que es la que importa:** este trabajo es copiar un diseño, no
interpretarlo. Armé la rueda leyendo el CSS y mirando una captura, y di por
buena la primera versión sin comparar número contra número. El CSS de la
maqueta tiene capas de correcciones encimadas, así que leerlo no alcanza:
hay que **medir lo que termina aplicándose** y contrastar pieza por pieza.
El procedimiento quedó escrito en `_diseno-nuevo/MEDIDAS.md`.

### El contador del hero no arrancaba nunca

*2026-12-18, etapa 4.* Las dos cifras del hero se quedaban en su primer
valor: "0 Años" y "+ 1000 Alumnos".

**Causa:** el contador es un rodillo —una columna con todos los valores, uno
debajo del otro, dentro de una ventana de un renglón de alto— y el
`IntersectionObserver` estaba mirando **la columna**. Con treinta y seis
valores a 3rem, la columna mide casi 1900 px de alto, así que el umbral de 40%
exigía casi 750 px suyos dentro de la pantalla y nunca se cumplía. La ventana,
en cambio, mide un renglón.

**Arreglo:** observar la ventana. Vale como regla: un
`IntersectionObserver` con umbral mide la caja del elemento, no la parte que
se ve. Sobre algo recortado por `overflow: hidden`, hay que observar el
recorte, no el contenido.

### El "+" se iba a un renglón propio encima del número

*2026-12-18, etapa 4.* En el contador de alumnos el signo quedaba flotando
arriba del 6000. Resistió ponerle `inline-flex` al contenedor, `flex: none` a
las piezas y `white-space: nowrap` en dos niveles.

**Arreglo:** dejar de tener dos cajas. El prefijo ahora va dentro de cada
renglón del rodillo, que es texto fijo y se ve quieto igual mientras el número
gira. Dos cajas que tienen que ir juntas sí o sí es más frágil que una sola
caja con todo adentro.

### `next build` rompe el servidor de desarrollo que esté corriendo

*2026-12-18, etapa 4.* Después de compilar, el sitio en `localhost` empezó a
devolver error 500: `Cannot find module './611.js'`.

**Causa:** `next build` y `next dev` escriben los dos en `.next`. La
compilación le pisó al servidor los fragmentos que tenía abiertos.

**Arreglo:** frenar el servidor, borrar `.next` y volver a levantarlo. Y de
acá en más, no compilar con el servidor de desarrollo prendido: para saber si
algo rompe, alcanza con que `next dev` lo compile.

### El extractor se comía todo el texto anterior a cada SVG en línea

*2026-12-18, etapa 1.* El `maqueta.html` salía empezando por la mitad de una
hoja de estilos, sin `<html>` ni `<head>`, y con fragmentos pegados
(`url(img/1708d7f72765.pngsvg+xml,%3Csvg…`).

**Causa:** el script separaba las imágenes base64 recorriendo el archivo con
`IndexOf('data:image/')`. Cuando una de esas URIs **no** era base64 —los SVG en
línea van como `data:image/svg+xml,%3Csvg…`— el script la salteaba moviendo el
cursor, pero sin copiar antes el tramo de texto intacto. Resultado: se perdía
todo lo que iba desde la imagen anterior hasta ese punto.

**Arreglo:** al saltear, copiar el tramo (`Append($html, $pos, ($i+11)-$pos)`)
antes de mover el cursor. Síntoma que lo delata: el archivo de salida arranca a
mitad de camino, o aparecen dos cosas pegadas sin separador.

### El carrusel encogía las cinco fotos al cerrar el bucle

*2026-09, "Aprender haciendo".* Al llegar al final del bucle las fotos se
achicaban a ~132 px y volvían a crecer durante unos 800 ms.

**Causa:** el salto invisible que cierra el bucle desactivaba la transición del
riel pero no la de las fotos, así que las fotos animaban el reacomodo.

**Arreglo:** el atributo `data-sin-transicion` apaga la transición de `.riel`,
`.pieza` y `.disparador` a la vez, y se saca después de **dos**
`requestAnimationFrame` (con uno solo el navegador todavía no aplicó el salto).

### El carrusel saltaba si se lo agarraba a mitad de animación

*2026-09.* **Causa:** `rielRef` estaba declarado pero nunca se le puso
`ref={rielRef}` al `<ul>`, así que la función que detecta el fin de la
animación salía siempre por la rama de "no hay elemento".

**Arreglo:** poner el `ref`. Vale como recordatorio: un ref declarado y no
asignado no rompe nada visible hasta que algo depende de él.

### El ancla dejaba la tarjeta 76 px más arriba de lo debido

*2026-09.* Eran tres causas apiladas, y arreglar una sola no alcanzaba:

1. faltaba `scroll-margin-top` (101 px, la altura de la navbar fija);
2. `Reveal` entra con un desplazamiento de 18 px que corría el destino;
3. el router de Next hace su propio salto al hash y pisa el `scroll-margin`.

**Arreglo:** el `scroll-margin-top`; que `Reveal` muestre sin animación lo que
contiene el hash actual; y `components/layout/AjusteAncla.js`, que rehace el
salto después de dos `requestAnimationFrame`.

### Una regex se comió la última letra de "Curso Inicial"

*2026-09.* El título quedaba "Curso Inicia.".

**Causa:** el script se había escrito con un heredoc de bash, y el heredoc se
comió las barras invertidas de la regex: `/\.\s*$/` llegó como `/.s*$/`, que
borraba el último carácter.

**Arreglo:** la regex se reemplazó por `endsWith(".")`. Y la lección más útil:
**los scripts se escriben con la herramienta de archivos, no con heredocs.**

### La unidad de /staff estaba escrita dos veces y gana la segunda

La hoja de la página abre con `--u: min(.72px, .0375vw)`. Copiarla dejó toda
la página un tercio más chica que el diseño: el bloque medía 668 px donde tenía
que medir 1003.

La diseñadora la vuelve a definir en la hoja global, con `!important` y otra
fórmula —el ancho común del sitio dividido por el lienzo de 1200—, y esa es la
que manda. **En esta maqueta, antes de copiar una medida hay que buscar la
propiedad en las dos hojas**, no solo en la de la página: ya pasó con el fondo
del hero, donde la segunda definición borraba tres focos de la primera.

---

### El carrusel del equipo necesita siete fotos y nosotros tenemos seis

Las fotos del staff rotan por ranuras: la 0 es la grande, de la 1 a la 4 las
miniaturas, y las dos últimas están fuera de cuadro, una a cada lado, para que
entren y salgan por los costados. Con los siete integrantes del diseño, el que
deja de ser la foto grande se va a la ranura que está escondida **detrás de
ella**: se desvanece sin moverse.

Con seis esa ranura no existe, y la foto grande salta directo a la de la
derecha: se la ve cruzar la pantalla entera a toda velocidad.

**Arreglo:** al que da la vuelta se le apaga el viaje durante ese dibujo, igual
que hace el diseño en su propio punto de cierre. Se mueve de una vez y el
desvanecido tapa el cambio. Va en un efecto de maquetado y no en una clase,
porque el navegador tiene que ver la transición apagada antes de enterarse de
la posición nueva.

---

### Chrome sin ventana no achica el ancho por debajo de ~500 px

Una captura pedida a 390 px de ancho salió con el texto cortado por la derecha y
una foto asomando fuera de la pantalla. Parecía un desborde de la página en el
teléfono.

No lo era: Chrome sin ventana no baja de unos 500 px, maqueta más ancho y recorta
la imagen a lo pedido. **Para medir en pantallas angostas hay que usar un marco
dentro de la página**, que sí toma el ancho que se le pida; midiendo así, el
documento daba 390 de ancho y 390 de desplazamiento, es decir ninguno. Las
capturas de teléfono se toman desde 560 px para arriba.

### El relleno de arriba de /contacto se aplicaba dos veces

El contenido de /contacto arrancaba 118 px más abajo que en el diseño, con
el mismo `padding-top` que la maqueta. Los dos lados decían 118 y el
nuestro empezaba en 118.

/contacto tiene un layout propio —es la única página de fondo claro, y el
fondo tiene que llegar hasta el pie—, y ese layout usaba `.pagina` del
mismo módulo CSS que la página. Al rehacer la hoja, `.pagina` pasó a ser
la clase del `<main>` y quedó puesta en los dos: el relleno se sumó.

**Arreglo:** el layout se queda con el fondo, en `.fondo`, y la página con
las medidas. La lección es más general: **un módulo CSS compartido por el
layout y la página de una misma carpeta no puede tener una clase llamada
como las dos cosas.**

---

### El borde de una fila contaba por fuera y el de un campo por dentro

Las dos filas de WhatsApp y mail quedaban 2 px más bajas que en el diseño,
con el mismo alto escrito. En la maqueta esas filas no heredan el
`box-sizing: border-box` que el sitio da a todo, así que su borde se suma
al alto; los campos del formulario, en cambio, lo declaran a mano y lo
llevan adentro. Dos píxeles por fila, pero mueven todo lo que viene
abajo: el mapa arrancaba 4 px antes y terminaba 25 px más largo.

**Para encontrarlo hay que leer el `box-sizing` computado**, no el alto:
los dos decían 52 px y uno medía 54.

### Un regex con `[\s\S]*?` delante vació un archivo entero

Para borrar una exportación con su comentario escribí un patrón que
empezaba con `/\*\*[\s\S]*?\*/` opcional. El motor no arrancó en el
comentario de esa exportación sino en el **primero del archivo**, y se
llevó las cincuenta líneas que había en el medio: el archivo quedó
vacío y el build cortó con "horariosVisibles is not a function".

Es la tercera vez que un regex se come algo que no tenía que tocar —ya
pasó con el extractor de SVG y con `content/reviews.js`—. **Para quitar
un bloque de código se busca el texto exacto, no un patrón**; y si el
bloque es largo, se compara la cantidad de líneas antes y después.

### El fondo de /director estaba casi negro, y la sonda no lo veía

El diseño declara `--bg:#0d1013` en la línea 2 de `omar.css` y más abajo
lo reescribe: `#app.pg-omar.dk{background:#262b30}`. Copié la primera.
La página quedó bastante más oscura que la maqueta, y en la sección de
trayectoria se notaba fuerte, porque ahí los paneles **no tienen fondo
propio** —solo un borde— y lo que se ve a través es el de la página.

De yapa, un segundo síntoma que parecía otro bug: una franja más clara
justo antes del pie. Era el `margin-bottom` del currículum, que **se
escapa del `<main>`** porque `.pagina` no tiene relleno abajo, y dejaba
ver el `body` —que ya estaba en `#262b30`—. Con el fondo corregido, los
dos colores coinciden y la franja desaparece sola. Un solo arreglo para
las dos cosas.

**Por qué no lo encontró la sonda de pintura:** `_pintura.html` empareja
elementos del cuerpo y **excluye la raíz de la página**, así que el color
de fondo del documento nunca entraba en la comparación. Es un punto
ciego, no un fallo de medición: por eso /director había dado "sin
diferencias" con 205 elementos emparejados.

**Es la segunda vez que copio una declaración que el diseño reescribe más
abajo** —la primera fue el hero marrón—. **Antes de copiar un valor hay
que buscar la propiedad en toda la hoja y quedarse con la última**, no
con la primera que aparece.

De paso quedó mapeado de dónde sale el fondo de cada página, que no es
obvio: el enrutador de la maqueta le pone la clase `dk` a nueve de las
once (`#262b30`), y las dos que no la llevan son la portada y contacto.
Encima, algunas páginas pintan además su propio `<main>`:

| Página | `<main>` | Fondo que vale |
| --- | --- | --- |
| portada | sin `main` | `#0d1013` de la raíz |
| cursos | sin `main` | `#262b30` por `dk` |
| ficha de curso | `main.ci` | `#fff` |
| carrera | `main.cr` | `#262b30` |
| contacto | `main.ct-pg` | `#fff` |
| galería | `main.gl` | `#262b30` |
| staff | `main.st` | `#262b30` |
| director | `main.om` | sin fondo propio: `#262b30` de `dk` |
| workshops | `main.cr ws` | `#262b30` |
| instituto | `main.cr ins` | `#262b30` |

Las dos fichas de curso son el caso raro: su `<main>` es blanco en el
diseño y el nuestro es `#262b30`, pero **las secciones lo tapan de punta
a punta** y las dos páginas se ven iguales. Se deja como está para no
mover algo que hoy coincide.

### Nuestro CSP bloqueaba las fuentes de la maqueta, y medí mal

La maqueta la servimos desde `public/`, así que **le caen los
encabezados de seguridad del sitio**: `style-src 'self'` y `font-src
'self'`. La maqueta pide Archivo a `fonts.googleapis.com`, y esa hoja
nunca llegaba. Resultado: **abierta en `localhost:3000` la maqueta
dibuja todo en Arial**, títulos incluidos, y su `document.fonts` está
vacío.

Casi diagnostico al revés por eso: medí que el título del diseño era
Arial y el nuestro Archivo, cuando en realidad **los dos son Archivo** y
coinciden. La pista fue que `document.fonts` no tuviera ni una cara
cargada aunque `curl` a Google Fonts devolviera 200.

**Para medir tipografía hay que sacar la maqueta de nuestro servidor**:
se copia a una carpeta aparte, se le inyecta la sonda antes de
`</body>` y se abre con `file:///`. Ahí sí carga Archivo y aparecen las
siete caras. Para cajas y colores da igual, porque la fuente no cambia
las medidas que el CSS declara —pero sí los cortes de renglón—.

---

### Un radio sin recorte deja las esquinas en punta — 26/12/2026

La foto del encabezado de `/carrera` tenía su `border-radius` pero no
`overflow: hidden`, así que la imagen se dibujaba por encima del radio y
las cuatro esquinas salían cuadradas. El diseño sí lo recorta. Barrido
el resto del sitio por el mismo descuido —contenedor con radio, foto
adentro con `object-fit: cover`, sin recorte—: solo aparece el de las
tarjetas de `/workshops`, donde es a propósito, porque la tarjeta
recorta por fuera y el radio queda tapado arriba.

---

### La sonda de pintura empareja por estructura y se saltea medio sitio — 26/12/2026

Las tarjetas de año de `/carrera` tenían el renglón «AÑO 1 · 9 MESES» a
12,5 px en light y gris, cuando va a 10 px en bold y negro: la regla
`.tarjeta p` le ganaba a `.meta` por especificidad y le pisaba cuerpo,
tamaño y color. El letter-spacing y las mayúsculas sí pasaban, porque
`.tarjeta p` no los declara, y eso disimulaba el resto. El diseño gana
por lo mismo al revés: su `.card .mt` es más específico que su
`.card p`.

Lo grave no es el bug: es que `_pintura.html` lo tenía delante y no lo
vio. Esa sonda empareja los elementos por su lugar en el árbol, y en
`/carrera` dejaba **150 de 197 sin pareja**; en `/director`, 53 de 111.
Las páginas largas pasaban «sin diferencias» midiendo un cuarto de lo
que tienen.

`public/_letra.html` empareja por el **texto** —normalizado— y compara
cómo está escrito: cuerpo, peso, interlineado, espaciado, color,
cursiva y alineación. Tres trampas la llenaron de ruido al principio:

- **text-transform.** La maqueta escribe «FORMACIÓN» en el HTML y
  nosotros «Formación» con `uppercase`: la propiedad difiere y lo que se
  lee es lo mismo. Compara el texto ya transformado.
- **line-height: normal.** No se compara con un número. Medirlo clonando
  el elemento tampoco sirve: el clon hereda el alto fijo del botón o de
  la fila y miente. Se deja fuera antes que informar de más.
- **color-mix()** devuelve `color(srgb …)` donde la maqueta escribe
  `rgba()`. Se normalizan las dos notaciones.

Con eso, el barrido de las once páginas dio tres cosas más: los nombres
sobre las fotos de la portada iban en 700 y van en 600; el título del
cierre va en negro puro y no en la tinta azulada; el «(opcional)» de los
campos va en `#6b7780`. Todo lo demás, idéntico.


---

### El virtual time no corre los IntersectionObserver — 26/12/2026

Todas las sondas se miden con Chrome headless y `--virtual-time-budget`,
que adelanta los temporizadores para no esperar. Pero **no dispara los
IntersectionObserver ni corre las animaciones CSS**: lo que depende de
"cuando esto asome en pantalla" da cero aunque el elemento esté a la
vista. Costó un diagnóstico en falso: la precarga de la galería parecía
no funcionar, y lo que no funcionaba era el banco de medición.

La prueba que lo deja claro: con el botón a 447 px del borde superior de
una ventana de 900, un observador propio registraba **cero disparos**.
El mismo documento, medido con el reloj de verdad, registra uno.

Para esos casos va `medir-real.cjs`: levanta Chrome con
`--remote-debugging-port`, le habla por WebSocket —`WebSocket` es global
desde Node 22— y lee el bloque de medidas después de esperar de verdad.
Lo demás sigue con virtual time, que es mucho más rápido.

---

### La galería bajaba el bloque siguiente recién al apretar "ver más" — 26/12/2026

Las ocho fotos que suma el botón empezaban a descargarse con el clic, así
que los huecos se llenaban de a uno. Ahora el bloque se monta en cuanto
el botón asoma, con alto cero, y sus fotos se bajan en segundo plano. Al
apretar no hay **ni una petición nueva**.

Dos detalles que hacen que funcione:

- **`height: 0`, no `display: none`.** Con `display: none` el navegador no
  descarga nada, que era justo lo que se quería adelantar.
- **El bloque no cambia de lugar en el árbol.** Al mostrarlo solo pierde
  una clase, así que React no vuelve a montar las `<img>` y lo que ya
  está descargado se queda.

De paso, el `sizes` del mosaico declaraba 40vw cuando la celda más ancha
ocupa 37vw con tope en 680 px, y cada foto lleva ahora una miniatura
borrosa de doce píxeles. Las veinticuatro juntas pesan tres kilobytes y
las genera `npm run borrosas`.

Las veinticuatro fotos completas se sirven en **311 KB**; los archivos en
disco suman 5,4 MB.


### El mapa de Google se dibujaba a la mitad del marco (27/12/2026)

**Síntoma.** El mapa del pie y el de /contacto mostraban un recorte chico
arriba a la izquierda y el resto en gris. El marco siempre midió lo que
tenía que medir: lo que salía mal era lo que Google dibujaba adentro.

**Qué se descartó, en orden.** La URL —se probó `maps/embed?pb=`, la
oficial que usa la maqueta de la diseñadora, y una tercera variante: las
tres se recortan igual—; recargar el marco con el tamaño ya resuelto;
cambiarle el tamaño después de cargar para forzar un redibujado. Ninguna
cambió nada, porque lo que falla pasa adentro del iframe.

**Dónde aparece.** Solo cuando Chrome emula un dispositivo con densidad
mayor que 1, que es el modo responsive de las herramientas de
desarrollo. En ventanas reales de densidad 1, 1,25, 1,5 y 2 el mapa
siempre llenó el marco. No depende del ancho, del modo móvil, del toque
ni de la URL.

**Corrección.** Se dejó de usar el iframe. El mapa lo dibujamos nosotros
con Leaflet y las piezas de OpenStreetMap, en una sola pieza compartida
—`components/media/MapaUbicacion.js`— que usan el pie y /contacto.
Siendo imágenes nuestras dentro de nuestro HTML, miden lo que les
decimos. De paso saca de todas las páginas el JavaScript que Google
bajaba, porque el pie está en todas.

**Lo que hubo que tocar además.** La política de seguridad: `img-src`
bloqueaba las piezas del mapa —se armaba el mapa y quedaba vacío— y
`frame-src` ya no necesita permitir google.com. Y el alto: con
`height: 100%` en la pieza compartida, el alto que escribe el pie
perdía y la caja medía lo que midieran las piezas —289 donde el diseño
pide 286—. El alto lo pone quien la usa.

**Lo que no era.** El mapa del pie es angosto en escritorio —197 px a
1500 y 138 a 1100— porque así es el diseño: se midió la maqueta y da lo
mismo. Lo que sí difería era el alto, que la maqueta fija en 286 y acá
salía de un `flex: 1`.

**CARTO ya no sirve sin cuenta.** Se probaron sus mapas, más sobrios:
hoy devuelven las piezas con «API KEY REQUIRED» escrito encima.

**Esta entrada quedó atrás.** Al día siguiente la escuela pidió volver
al incrustado de Google y se volvió. Ver «Vuelve el mapa incrustado de
Google», acá abajo, que además corrige dos datos de esta: el ancho del
marco en escritorio y de dónde sale exactamente el recorte.

**Y el recorte seguía abierto.** Lo de «de dónde sale el recorte» que
promete la entrada de abajo también resultó falso. Ver «El banco de
medición mentía sobre el mapa», del 29.

### El globo del premio se le venía encima a la foto (29/12/2026)

**Síntoma.** «El globito se toca con la foto. Se ve mal.» Con el globo
ya abriéndose en el teléfono —ver la entrada del 28—, caía de lleno
sobre el retrato de Omar y cortaba por la mitad la foto que asoma en
la esquina de arriba.

**Por qué.** Salía para abajo, y para abajo empieza la composición. El
globo iba de 454 a 563 y la composición arranca en 400: estaba entero
adentro.

**Por qué no alcanzaba con correrlo.** Los tres círculos son el primer
hijo de la composición, así que abajo de ellos no hay aire ninguno; y
arriba hay 24 px, que no alcanzan para un globo de 109.

**Cómo quedó.** El globo sale para arriba y la composición entera baja
mientras hay uno abierto: 150 px de margen contra los 24 de siempre,
con su transición. Es margen y no relleno a propósito, porque así el
alto de la composición no cambia y las dos fotos de las esquinas, que
se ubican en porcentaje de ese alto, bajan con ella sin
desacomodarse. El estado abierto se detecta con
`:has(.premioAbierto)`, sin tocar el componente.

**Y la separación son 48 px, no 10.** La foto de la esquina tiene
`top: -9 %`, o sea que asoma 34 px por encima del borde de la
composición: con diez, el globo le seguía cayendo sobre el ángulo.

**Medido.** A 390, los tres globos van de 388 a 478 —el más alto, de
369 a 478—, con 33 a 52 px de aire respecto del botón de arriba y 11 a
14 respecto de la foto de abajo. Ninguno se sale de la pantalla. El
margen de la composición pasa de 24 a 150 al abrir y vuelve al cerrar.
Escritorio sin cambios: el globo sigue saliendo de costado, 262 px.

### El banco de medición mentía sobre el mapa (29/12/2026)

**Esta es la entrada importante de las tres del mapa.** Las otras dos
dieron el caso por cerrado dos veces, y las dos veces estaba abierto.
El error no fue de CSS: fue de método.

**Qué se había concluido.** Que el mapa dibujado a 1/densidad del
marco era cosa del modo «Dispositivo» de Chrome y no del sitio. Con
densidad 1 llenaba el marco, con densidad 2 salía a la mitad y con 3 a
un tercio; en una ventana de verdad llenaba el marco. De ahí salió la
frase «no hay nada que corregir de este lado», y se cerró.

**Por qué estaba mal.** Nunca se corrió un control. El banco mide
poniendo un marco de otro dominio en una página y fotografiando el
resultado, y resulta que **a densidad mayor que 1 dibuja mal cualquier
marco de otro dominio, sea cual sea**. Se comprobó recién ahora, con
tres controles en la misma corrida: un mapa de OpenStreetMap sale a
116 × 66 de 350 × 200, idéntico al de Google; y una página de error de
Google —texto negro sobre blanco, sin mapa ninguno— sale exactamente
igual. Una página de error no tiene nada que escalar.

Es un defecto conocido de Chromium con los marcos que corren en otro
proceso cuando se les fuerza la densidad desde afuera, y el remedio es
medir con densidad 1. No tiene relación con Google Maps.

**Las ocho variantes que se probaron encima de eso no prueban nada.**
Quitar la carga diferida, poner las medidas en el atributo, el marco
sin recorte, el marco por proporción, el truco del ancho de un píxel,
el iframe en píxeles fijos, las dos direcciones de incrustado de
Google: las ocho daban 116 × 66, porque las ocho medían el defecto del
banco y no el del sitio. Las seis de la entrada del 28 tampoco valen.

**La regla, que es lo que hay que recordar.** Antes de creerle a una
medición, hay que correr un control que tenga que dar distinto. Si el
control da igual que el caso, lo que falla es el instrumento. Acá
alcanzaba con poner una página cualquiera en un marco y ver que
también salía chica.

**Y la segunda regla.** El cliente lo ve en su teléfono y acá no se
reproduce. Cuando pasa eso, la máquina donde el problema es real es la
del cliente, y la prueba va ahí: se le arma una página con los casos
numerados y se le pide una foto. Es lo que se hizo, en una página
`/prueba-mapa` que después se borró.

**Y en un teléfono de verdad no pasa.** La pregunta que quedaba
abierta la contestó el cliente en una línea: lo que estaba mirando era
el modo responsive de su computadora, no el teléfono. Su propia foto
del teléfono, la de /contacto del 28, muestra el mapa entero llenando
el marco.

**El control, con los nueve casos medidos.** La página de prueba se
midió a las dos densidades. A 3, los ocho marcos de otro dominio
—siete de Google y uno de OpenStreetMap— dibujan el 12 % del marco, y
el noveno, que es una página del propio sitio, dibuja el 100 %. A 1,
los nueve dibujan el 100 %, incluido el caso 1, que es el mapa tal
como está en el sitio.

Eso cierra el diagnóstico sin lugar a dudas:

| densidad | marcos de otro dominio | marco del propio sitio |
|---|---|---|
| 3 | 12 % del marco | 100 % |
| 1 | 100 % | 100 % |

El mapa del sitio está bien. Lo que falla es el modo responsive
cuando la densidad está en más de 1, y falla con cualquier marco que
corra en otro proceso. El del propio sitio corre en el mismo proceso y
por eso se salva: es el control que faltaba.

**Cómo comprobarlo en diez segundos.** En las herramientas de
desarrollo, en el modo Dispositivo, poner la densidad —DPR— en 1. El
mapa llena el marco. Subirla a 2 o 3 y se vuelve a arrinconar, con
cualquier mapa.

**Confirmado por el cliente** el 29/12/2026, mirándolo en su teléfono:
se ve bien. La página de prueba y el permiso de OpenStreetMap en la
CSP se borraron el mismo día; el `'self'` de `frame-src` volvió a
quedar sólo en desarrollo, como estaba.

**Lo que queda de todo esto** no es una línea de código: es la regla
del control. El mapa nunca estuvo roto.

**El mapa sigue siendo el de Google.** Se deja dicho porque la página
de prueba lleva un caso con OpenStreetMap y se presta a confusión: ese
caso está sólo para saber si el marco se achica por ser de Google o
por ser de otro dominio. El del sitio no se toca: lo pidió la escuela.

### En el teléfono el abanico pasa a ser una sola foto (28/12/2026)

**Por qué.** Con el tope puesto, la escuela lo miró de nuevo y las
vecinas le seguían quedando cortadas contra el borde. Se le ofrecieron
las dos geometrías que entran en 390 px y eligió una tercera: «que en
mobile se vea una sola, y las demás aparezcan cuando se aprieta la
flecha, como un fade in fade out».

**Lo que no entraba.** Con cinco fotos, las de los costados quedan en
47 px. Con tres, o las vecinas se cortan contra el borde o hay que
bajar la del medio de 222 a 145 px para meterlas enteras. No hay una
tercera geometría de abanico que entre.

**Cómo quedó.** Un solo lugar en la tabla del teléfono, y el lugar de
afuera en el mismo punto: las que esperan turno están apiladas debajo
de la que se ve, del mismo tamaño y en la misma posición, con opacidad
cero. El cambio es entonces un fundido y no un viaje, y sale de la
misma transición de opacidad que ya tenía el componente, sin lógica
nueva.

**Lo único que hubo que agregar.** El apilado. La que entra tiene que
quedar arriba: si no, la que sale la tapa mientras se desvanece y el
fundido se ve sucio. En escritorio el apilado lo sigue dando el orden
del DOM, que es el que el abanico necesita.

**No se perdió nada.** Las flechas, el deslizar con el dedo, el rótulo
de la foto y el toque que la abre ampliada funcionan igual. El tope
del escenario también sigue: la foto mide 276 px de 390 a 960, y 254
en una pantalla de 360.

**El ancho se eligió por las flechas.** El primer intento fue 0,82 del
escenario y lo vio la escuela: con la foto en 302 px, los dos círculos
de 36 quedaban encajados entre el borde de la pantalla y la foto,
tocando las dos cosas. Con 0,75 quedan 274 px en el medio y diez de
aire de cada lado. En el abanico esto no pasaba porque las flechas se
apoyaban sobre las fotos vecinas.

**Medido.** A 390 la foto va de 57 a 333, con las flechas en 12 y 342
y nueve píxeles de aire entre cada una y la foto; a 360, cinco. A
mitad del fundido la que sale está al 27 % detrás y la que entra al
73 % adelante, las dos en el mismo lugar y del mismo tamaño. De 970
para arriba el abanico de cinco está intacto: 228 px la del medio a
970 y 300 a 1500. El gesto, probado en /carrera: a la izquierda
avanza, a la derecha vuelve, un toque corto no hace nada.

### Los dos carruseles crecían sin tope hasta los 960 px (28/12/2026)

**Síntoma.** «Esto está horrible así, quedó bug el deslizar.» La
captura era el abanico de trabajos en una ventana de 520 px: la foto
del medio enorme y las dos vecinas cortadas por la mitad contra el
borde.

**Causa.** En modo angosto los lugares del abanico se miden en
fracción del ancho disponible, y nada los frenaba. La foto del medio
iba creciendo con la pantalla:

| ancho | la del medio |
|---|---|
| 390 | 222 × 278 |
| 520 | 300 × 375 |
| 768 | 448 × 562 |
| 960 | 564 × 707 |
| 970 | 228 × 285 |

A 961 entra el abanico de cinco y la foto vuelve a su tamaño del
diseño: el salto era de más del doble, en un píxel.

**Cómo quedó.** Las fracciones se miden contra el ancho del escenario
en una pantalla de 390 —366 px— y no contra el ancho a secas. Por
debajo todo encoge con la pantalla, igual que antes; por encima el
abanico se queda quieto y se centra. La del medio queda en 222 en todo
el rango angosto y el de cinco arranca en 228: el cambio ya no se nota.

De yapa, las vecinas dejan de cortarse en cuanto hay lugar: a 390
siguen asomando por el borde —no hay manera de meter tres enteras sin
dejar la del medio en 145 px— pero de 520 para arriba entran enteras
solas, porque lo que crece es la separación y no la foto.

**El escenario se angosta con el abanico.** Si no, en una tablet las
flechas se quedaban contra los bordes de la pantalla, a trescientos
píxeles de la foto más cercana. El tope se lo pone el componente al
escenario, así el número vive en un solo lugar.

**Y el mismo defecto en /staff.** Ahí era peor: la foto grande es
cuadrada y ocupa el renglón entero, así que a 960 medía 920 de lado y
el bloque entero terminaba en 1961 px de alto, contra los 317 que mide
un píxel más allá. Va con tope de 480 —el ancho que tiene la ficha en
pantalla grande— y centrado.

**Los otros dos carruseles están bien.** El de opiniones de la portada
tiene la tarjeta en `min(400px, 78vw)`: mide 400 de 520 para arriba y
sigue midiendo 400 en escritorio. La galería es una grilla, no crece.

**Lo que no se tocó, y conviene mirar alguna vez.** Entre 700 y 960 px
el sitio entero sigue en una columna, que es la decisión de la etapa
móvil: la foto de cada ficha de curso mide 920 de lado, la tarjeta de
un workshop ocupa la pantalla completa, y las personalidades del
director se apilan en 4289 px de alto. No está roto —es un teléfono
grande— pero una tablet en horizontal se vería mejor con dos columnas.

**Medido.** La del medio: 204 a 360, 222 de 390 a 960, 228 a 970, 300
a 1500. /staff: 350 a 390 y 480 de 520 a 960, con el bloque en 1175 de
alto en vez de 1961.

### Los globos de los premios no se abrían en el teléfono (28/12/2026)

**Síntoma.** Los tres círculos de reconocimientos de Omar en la portada
no mostraban nada al tocarlos. Lo vio el cliente: «pierde un poco la
gracia, no se puede ver lo que hay en esos iconos».

**Causa.** Dos, encadenadas.

La clase `premioAbierto`, que es la que pone el clic, estaba escrita
adentro de un `@media (hover: hover)` junto al `:hover` y al
`:focus-visible`. En una pantalla táctil esa consulta no se cumple, así
que el estado que existe justamente para el toque no llegaba a
aplicarse nunca. El componente ya hacía su parte: alterna la clase al
tocar y cierra al tocar fuera o con Escape.

Y aun mostrándolo, el globo habría medido 44 px de ancho. Su regla es
`width: min(320px, 100%)`, y ese 100% se resuelve contra el círculo,
que es el que lleva `position: relative`. En escritorio no se nota
porque ahí el globo sale de costado con su propio ancho.

**Cómo quedó.** El estado abierto sale de las consultas de mouse, en
esta sección y de paso en la barra y el menú, donde pasaba lo mismo con
la página actual. En el teléfono el globo se cuelga de la fila de los
tres círculos y no de cada uno, así que queda centrado en la pantalla y
puede ocupar `min(320px, 100vw - 40px)`.

**Lo que costó un segundo intento.** Al abrirse, el círculo crece un
12 % con un `transform`, y un elemento transformado pasa a ser el marco
de referencia de lo que tenga posicionado adentro aunque no esté
posicionado él. El globo volvía a colgarse del botón, salía un 12 % más
grande —358 px— y se iba 44 px afuera de la pantalla. El agrandado pasó
del círculo al ícono.

**Medido.** A 390: globo de 320 px, de 35 a 355, visible y sin
desbordar la página. A 1500 sigue saliendo de costado, 262 px, igual
que antes.

### El menú no marcaba en qué página estaba (28/12/2026)

Sale de lo anterior y es el mismo error escrito en otros dos lugares.
En `MenuMobile` y en `Navbar`, el celeste de la página actual
—`.activo`— y el del enlace a contacto —`.destacado`— vivían adentro
de `@media (hover: hover)`, junto al `:hover` con el que compartían la
declaración. El del menú no se veía en ningún teléfono, que es el único
lugar donde ese menú se abre. El de la barra se perdía en una tablet
ancha, que muestra la barra entera y no la hamburguesa. El subrayado
del activo, lo mismo.

No es una reacción al mouse: es el estado del enlace. Va afuera.

**Medido.** En /contacto a 390, el menú marca «Contacto» en el celeste
de marca; a 1500 la barra lo marca en el celeste oscuro que el diseño
usa sobre vidrio claro.

### El formulario de contacto corría la página en el teléfono (28/12/2026)

**Síntoma.** Tres cosas en la misma captura del cliente: la página
entera desplazada hacia la derecha, los textos de ejemplo de los campos
pegados al borde, y la palabra WHATSAPP tocando el ícono del teléfono.

**El desplazamiento.** Un campo de texto no se achica por debajo del
ancho de su atributo `size`, que son veinte caracteres, y la columna de
una grilla arranca en el ancho mínimo de lo que tiene adentro. Con
`grid-template-columns: 1fr` las dos tarjetas medían 393 px en una
pantalla de 390 y la página quedaba con 23 px de más para correr. La
barra flotante los seguía, porque su `100%` se mide contra la página y
no contra la ventana: por eso se veía corrida ella también. Se escribe
`minmax(0, 1fr)` en las dos grillas.

**Los textos pegados.** El aire de adentro de los campos son 28
unidades del diseño. En una pantalla grande dan 19 px; con la unidad
del teléfono, que vale 0,0427vw, daban 4,7. Es el mismo caso de los
íconos de 4,4 px de ayer. Van 20 px escritos en píxeles, y el separador
de la tarjeta de datos, que daba 2,3 px, va en 12.

**WhatsApp contra el ícono.** La columna del rótulo mide 150 unidades,
que acá son 90 px, y la palabra WHATSAPP mide 94: se pasaba y no
quedaba ni un píxel de aire. Subirla no alcanzaba: adentro de la fila
quedan 278 px y el mail solo ya mide 197. En el teléfono el rótulo pasa
arriba y el dato abajo, con sus 44 px de alto para el dedo.

**Medido.** A 390 la página mide 390 y no 413, las dos tarjetas 350, el
aire de los campos 20 px y el mail entra entero. A 1500 nada cambió:
los campos siguen con sus 18,9 px, las filas en dos columnas y el
rótulo a 22 px del ícono.

### El abanico del teléfono vuelve a ser abanico (28/12/2026)

**Lo que pidió el cliente.** En el teléfono «Aprender haciendo»
mostraba una sola foto del ancho de la pantalla. Se veía bien, pero
dejaba de funcionar como lo que es: un vistazo a los temas del curso.
Con un solo rótulo por vez no se percibe que hay diez. También pidió
poder arrastrar, que en un teléfono es lo que se intenta antes que las
flechas.

**Cómo quedó.** Un abanico de tres en vez de cinco: la del medio al
60% del ancho y las vecinas al 42%, asomando por los costados. Los
lugares del teléfono van en fracción del ancho disponible, no en
píxeles del lienzo de 1250: ahí lo que manda es la pantalla. Con cinco
no entraba —era el motivo de haber puesto una sola— porque los de los
costados quedaban en 47 px.

**El arrastre.** Se mide de punta a punta al levantar el dedo, en vez
de seguirlo en vivo: el abanico ya viaja con una transición del CSS y
moverlo a mano pelearía con ella. Mismos descartes que la lupa de la
galería —menos de 45 px es un toque, y más vertical que horizontal es
alguien bajando por la página—, así el gesto se comporta igual en todo
el sitio. El escenario lleva `touch-action: pan-y` para quedarse con
el movimiento horizontal y dejarle el vertical al navegador.

**Un detalle que hubo que resolver.** El toque que cierra el
deslizamiento llega después como clic, y abría la foto ampliada además
de mover el abanico. Se marca el gesto y el clic siguiente lo ignora.

**El rótulo de las vecinas no se muestra acá.** Asoman cortadas por el
borde de la pantalla y el rótulo se cortaba con ellas: «Fotografía
gastronómica» se leía «astronómica». Las fotos solas ya dicen que hay
más, y el nombre se lee al traerlas al centro.

**Medido.** A 390: escenario 366×340, la del medio 222×278 y las
vecinas 156×195. El gesto: a la izquierda avanza, a la derecha vuelve,
20 px no hacen nada y 60 px horizontales con 140 verticales tampoco.
Escritorio sin cambios: cinco fotos, 300×376 la del medio, y tocar una
lateral la sigue trayendo al centro.

### Los íconos de la ficha de curso, de 4,4 px (28/12/2026)

**Síntoma.** En el teléfono, los cinco íconos de «lo que viene
incluido» —certificación, préstamo de equipos, estudio equipado,
apuntes, acompañante— eran puntos. Lo vio el cliente en su propio
teléfono.

**Qué era.** La causa raíz de la etapa móvil, sobreviviendo en una
regla: `width: calc(var(--u) * 24)`, que en escritorio da unos 21 px
y con la unidad del teléfono da 4,4.

**Por qué se escapó del barrido de la etapa móvil.** La etapa móvil sí
lo había visto y había escrito la corrección, pero apuntada al
elemento equivocado: `.incluido svg { width: 18px }`. El ícono no es
un dibujo suelto sino un `<span>` que usa el PNG del diseño como
máscara, para tomar el color del CSS. La regla no alcanzaba a nada y
nadie lo notó, porque una regla que no aplica no da error.

**La misma razón por la que no lo encontré al primer intento.** El
barrido de íconos minúsculos buscaba `svg` e `img`. Se rehízo para
que mire cualquier cosa que dibuje: eso incluye los `<span>` con
máscara o con fondo. Con ese barrido las doce páginas quedan limpias;
el único caso era este, cinco veces en las dos fichas de curso.

**Para la próxima.** Una regla de media query que apunta a `svg`
cuando el ícono es un `<span>` no se queja: simplemente no hace nada.
Conviene medir el resultado y no dar por hecho que la regla aplicó.

### Las diez del Curso Profesional, a tamaño original (28/12/2026)

**Qué pasaba.** En el abanico «Aprender haciendo» las fotos del
Profesional se veían bien en miniatura, pero al ampliarlas quedaban
cortas. Estaban a 600×750, que es como las guardó la maqueta: alcanza
para la miniatura y nada más. Las del Inicial no tenían el problema
porque van dos veces, recortadas para la miniatura y enteras en
`originales/`. También se notaba en /carrera, que muestra las de los
dos cursos juntas.

**Lo que mandó la escuela.** Las diez a tamaño original, de 864×1080 a
2920×2920. Sin rotación EXIF y en sRGB, así que no hubo sorpresas.

**El recorte del diseño no es al centro.** Recortar 4:5 al centro
coincidía en siete de las diez, pero no en «Dirección de modelo»,
«Dominio de la luz» ni «Fotografía infantil»: la diseñadora corrió el
encuadre, y en las apaisadas bastante. Como el cliente ya aprobó ese
encuadre, en vez de recortar al centro se buscó cuál había usado ella.

**Cómo se buscó.** Para cada foto se recorre el espacio de recortes 4:5
—ancho, x, y— y se compara cada candidato con la miniatura aprobada. La
huella de cada candidato sale de una tabla de sumas acumuladas, que da
el promedio de cada celda en cuatro lecturas y permite barrer fino; la
comparación es por correlación normalizada, que no se mueve si cambian
brillo o contraste. Barrido grueso, tres refinados y el recorte al
centro como candidato explícito.

**Resultado.** Ocho de las diez por encima del 97% de parecido, y la
comparación visual no las distingue. Las otras dos —la botella y
«Destaque tonal»— se quedan en 84% y 77%, y no es el método: la
miniatura aprobada muestra más campo del que tiene la foto original que
mandaron, así que ningún recorte la reproduce. Esas dos quedan con un
poco más de acercamiento que antes.

**Primer intento, descartado.** La misma búsqueda con huella chica por
vecino cercano y diferencia absoluta arreglaba las tres que fallaban
pero corría un poco las que ya estaban bien. Lo que lo resolvió fue
subir la huella a 64×80, promediar por área y pasar a correlación.

**Medido después.** El visor sirve 1510×1843 para mostrar 637×778,
igual que el Inicial. Las miniaturas van de 859×1074 a 1200×1500.

**De paso.** Las dos tablas de curso del README de imágenes estaban
viejas: listaban seis fotos cada una, con nombres que ya no existen
—`01-Profesional.jpg`, `01-Avanzado.jpg`—. Se regeneraron desde los
archivos reales, con las dos medidas de cada foto.

### Las flechas de los carruseles estaban 2,5 px bajas (28/12/2026)

**Síntoma.** El dibujo de la flecha no caía en el centro de su círculo:
quedaba un toque hacia abajo. Pasaba en los tres lugares que tienen
flechas redondas —el abanico «Aprender haciendo», que sale en
/cursos/inicial, /cursos/profesional y /carrera; el carrusel de /staff;
y la lupa de la galería—.

**Qué era.** Las flechas son caracteres, «→» y «←», y lo que el
navegador centra es la caja del texto, no el dibujo. A 18 px de letra
esa caja mide 25: va de 20 por encima de la línea de base a 5 por
debajo. Las dos flechas ocupan de +9 a +1, así que su centro está 2,5
px más arriba que el de la caja. El círculo centraba la caja y el
dibujo quedaba bajo.

**Cómo se midió.** No sirve medir el elemento: su caja está centrada,
y por eso el desvío daba cero. Lo que hay que medir es el glifo
pintado, con `measureText` en un lienzo y la misma tipografía:
`actualBoundingBoxAscent` y `actualBoundingBoxDescent` dan dónde
cae el dibujo, y `fontBoundingBox…` dónde cae la caja.

**Medido.** Abanico 2,5 px; /staff 2,99; la lupa 2,45. Después del
arreglo: 0,5, 0,74 y −0,11, en escritorio y en teléfono.

**Corrección.** Un `padding-bottom` de 0,278 em —los 5 px de cola
divididos por los 18 de la letra— descuenta la cola que las flechas no
usan, y el centrado reparte lo que queda. Va en `em` para que siga
valiendo donde el tamaño de la letra cambia, que en /staff es
proporcional al ancho de la pantalla.

**La «✕» de cerrar queda afuera.** Comparte la regla con las flechas de
la lupa, y de entrada le apliqué lo mismo: es simétrica, ya estaba
centrada, y el ajuste la subió 2,61 px, el mismo error al revés. Se
separó en su propia regla.

### Vuelve el mapa incrustado de Google (28/12/2026)

**Por qué.** A la escuela no le gustó el mapa dibujado con Leaflet y
pidió volver al incrustado de Google, que es el que trae el diseño.

**Lo que se midió antes de tocar nada.** El recorte de la entrada
anterior se reprodujo, y esta vez quedó cerrado de dónde sale. El mapa
no se dibuja «chico»: se dibuja a exactamente 1/densidad del marco —185
× 115 adentro de 370 × 230 con densidad 2—, y a densidad 3 da un
tercio. Con densidad 1 llena el marco. En una ventana de verdad, aun
forzando densidad 2, llena el marco. Pasa igual con las dos direcciones
de incrustado que publica Google. Es el modo «Dispositivo» de las
herramientas de desarrollo de Chrome, no el sitio.

**Atención: lo que sigue de esta entrada no vale.** Se midió con un
banco que dibuja mal cualquier marco de otro dominio, así que ni el
diagnóstico ni los descartes prueban nada. Ver «El banco de medición
mentía sobre el mapa», del 29/12/2026. Se deja escrito para que no se
vuelva a dar por bueno.

**Las seis cosas que no lo arreglan**, todas probadas una por una:
quitar el `loading="lazy"`, poner los atributos `width` y `height` en
el marco, un pulso de tamaño después de cargar, volver a montar el
marco entero, insertarlo recién cuando la página terminó de acomodarse,
y dejar que el marco crezca después —este último caso se sospechaba
culpable y resultó inocente: el mapa se redibuja bien al crecer—.
No hay nada que corregir de este lado.

**Cómo quedó.** Se conserva la pieza compartida
`components/media/MapaUbicacion.js`, que usan el pie y /contacto, pero
ahora no lleva JavaScript propio: es un `<iframe>` con el
`loading="lazy"` del navegador, que ya hace lo que hacía el observador
a mano. El mapa se sirve desde `site.mapaIncrustado`, en
`content/site.js`, que es donde van los datos que puede querer cambiar
la escuela.

**Qué incrustado.** El oficial, `maps/embed?pb=`, que es el del diseño:
muestra el pin con el nombre de la escuela al lado, mientras que el
incrustado por coordenadas pone un pin mudo. Se le cambiaron la
longitud y la latitud del encuadre por las de Morón, porque el enlace
que da Google todavía venía con las del domicilio anterior. El
identificador del lugar es el mismo de `site.fichaGoogle`.

**La ficha de Google ya está mudada.** Se verificó: figura «República
Oriental del Uruguay 27» y su pin cae en el mismo punto que las
coordenadas del sitio. Había dos comentarios diciendo lo contrario —en
`content/site.js` y en `Footer.js`— y quedaron al día.

**Lo que se midió después.** El marco da 200 × 286 a 1500 y 141 × 286 a
1100, que es **exactamente** lo que da la maqueta a esos dos anchos. La
entrada anterior decía 197 y 138: esa medición era del lienzo de
Leaflet adentro del marco, que iba tres píxeles corto. El incrustado
llena el marco en los seis casos probados —el pie y /contacto, a 1500,
a 1100 y a 390—.

**Lo que se sacó.** Leaflet, de las dependencias y del todo. La
política de seguridad vuelve a permitir enmarcar `www.google.com` y
`img-src` deja de permitir las piezas de OpenStreetMap: las imágenes
del mapa ahora las pide Google adentro de su propio marco.

### La etapa móvil, de punta a punta (27/12/2026)

**La causa raíz.** El sitio entraba perfecto en cualquier pantalla, pero
no porque estuviera adaptado: era la maqueta de escritorio encogida,
como una captura achicada. Las medidas del diseño salen de una unidad
proporcional al ancho, y en un teléfono esa unidad vale 0,176 px, así
que un `calc(var(--u) * 24)` daba 4,2. Por eso nada desbordaba nunca y
nada se leía. La segunda variante del mismo error es
`font-size: min(Xvw, Ypx)`, que pone techo pero no piso: así el nombre
del director quedaba en 11,2 px, más chico que su propio epígrafe.

**Lo que se tropezó cuatro veces: la especificidad.** Las consultas
`@media` no suman especificidad. `.puntosLista li` le gana a
`.puntosLista`, `.form :global(input)` le gana a `.control`,
`.form :global(label)` le gana a `.etiqueta`, y la regla de puntos de
`/carrera` le gana a la de `FotosCurso`. Cuando una regla de móvil «no
hace nada», es esto antes que cualquier otra cosa.

**Medir el ruido antes de comparar.** La huella de la página —el
rectángulo de cada elemento— es la forma de saber si un cambio de móvil
tocó el escritorio. Pero la rueda de beneficios se posiciona con
JavaScript y los carruseles rotan solos: entre dos corridas idénticas
la portada da 234 líneas distintas y `/carrera` 616. Sin medir ese
ruido primero, cualquier diferencia parece un error. Las etapas de esta
jornada no mostraron un solo cambio real en escritorio.

**El `:hover` pegado.** En una pantalla táctil no hay puntero que se
pose: el navegador aplica el estilo al tocar y lo deja puesto hasta que
se toca otra cosa, así que un botón usado queda encendido. Las 72
reglas del sitio pasaron a vivir dentro de `@media (hover: hover)`,
envueltas en el lugar donde estaban para no mover la cascada. Se
verificó moviendo el mouse de verdad por el protocolo de depuración:
fingir `:hover` desde JavaScript no se puede.

**Los botones flotantes, medidos y dejados.** WhatsApp y «volver
arriba» se cruzan con cosas tocables en posiciones intermedias de
scroll, pero en el fondo de las cinco páginas medidas no hay un solo
choque: nada queda tapado de forma permanente. Decisión del usuario:
quedan como están.

**Falsos positivos que vuelven en cada barrido**, para no volver a
investigarlos: los marcadores de `/instituto` (son los bocetos de las
imágenes que faltan), la atribución del mapa (letra chica legal), el
campo trampa del formulario (oculto, para robots), las tarjetas de
opinión con opacidad 0 (no se ven ni se tocan) y el «contenido
cortado» de los carruseles, que es su `overflow` de siempre.

---

## Decisiones

- **El sitio se reorganiza, no se rehace.** Ver *Etapas del rediseño*.
- **Lo que el cliente escribió no se toca.** Títulos y textos propios de la
  escuela quedan tal cual, aunque convenga al SEO cambiarlos.
- **Dato sin confirmar no se publica.** Se marca con `PENDIENTE_CLIENTE` y los
  guardas (`publicable()`, `valorPublicable()`) lo omiten. Nunca se inventa.
- **El mapa lo dibujamos nosotros, con OpenStreetMap.** No hay iframe de
  Google en el sitio. Las piezas salen de `tile.openstreetmap.org`, que no
  pide clave ni cuenta; su licencia pide la atribución a la vista, y está.
  Su política de uso está pensada para tráfico moderado: si el sitio
  creciera mucho, habría que pasar a un proveedor con plan propio. CARTO,
  que era la alternativa más sobria, hoy pide clave.
- **La ficha de Google sigue apuntando al domicilio viejo** a propósito, hasta
  que la escuela verifique el local nuevo ante Google. Está avisada al cliente.
- **Las flechas del carrusel de opiniones van por fuera del carrusel**, no
  a 6 px de adentro como el diseño. Pedido del cliente el 26/12/2026: en
  el diseño caen encima de las reseñas laterales.
- **La barra de la portada no se parece a la de las otras diez páginas**, porque
  el diseño las hace distintas. Copiado tal cual y en consulta con la
  diseñadora. Junto con la ficha de Google, son las dos cosas que hoy un
  visitante puede ver raras.
- **Los comentarios se actualizan en el mismo cambio** que toca el código al que
  se refieren.
- **La nota de privacidad de /contacto se queda**, aunque el diseño no la
  traiga. Va debajo del botón: «Usamos tus datos únicamente para
  responderte esta consulta». Es la única diferencia de alto que queda
  contra la maqueta en esa página —21 px— y sacarla sería retroceder en
  algo que la política de privacidad promete.
- **La indexación está apagada** hasta el lanzamiento (`NEXT_PUBLIC_INDEXAR`).

---

## Trampas del entorno

- **Node no está instalado en esta máquina.** El PATH nombra
  `C:\Program Files\nodejs\` pero la carpeta no existe; sobrevivió el
  `node_modules` del proyecto. Hasta reinstalarlo no se puede levantar el
  servidor de desarrollo ni correr nada de npm.
- **El shell es PowerShell, no bash.** Sin `&&` ni `||`, sin ternarios. Los
  here-strings `@'…'@` necesitan el cierre en la columna 0, y los mensajes
  largos de git conviene pasarlos con `-F archivo` en vez de `-m`.
- **Las regex con `Singleline` sobre archivos de varios MB cuelgan.** Para
  recorrer archivos grandes, `IndexOf` en un bucle.
- **No se le redirige `stderr` a un .exe desde PowerShell 5.1.** Un `2>$null`
  sobre `chrome.exe` convierte cada línea que Chrome escribe en un error de
  PowerShell y corta el script, aunque Chrome haya terminado bien. Para llamar
  a un ejecutable y esperar a que termine: `Start-Process -Wait -NoNewWindow`.
- **La consola de PowerShell muestra mal los acentos** (`EvoluciÃ³n`). Los
  archivos están bien en UTF-8; es la consola. Para revisar contenido con
  acentos, leer el archivo, no mirar la salida del comando.

---

## Post-entrega del sitio

Lo acordado el 27/12/2026 para proponerle al cliente una vez entregado
el sitio y cobrado el saldo. **Nada de esto está vendido todavía.**

El sitio se cobró 1500 USD, con 750 pagados y 750 pendientes. La idea
de cobrar la demora del cliente se descartó: lo que se ofrece es
trabajo real, no previsto en el alcance original.

### Lo que se ofrece

| Servicio | Precio | Qué incluye |
| --- | --- | --- |
| **Las inscripciones ordenadas** | 200 USD, una vez | Tabla en Supabase, que la ruta del formulario escriba ahí además de mandar el mail, y una página del sitio con clave donde se ven y se exportan |
| **Las estadísticas** | 170 USD, una vez | Analítica autoalojada, eventos en los botones de WhatsApp, y los ajustes de CSP y política de privacidad que eso pide |
| **Las dos juntas** | 330 USD | Hay ahorro real: una sola puesta en marcha |
| **Mantenimiento** | 60 USD/mes | Actualizaciones, respaldo, arreglos, control de que siga en línea, resumen mensual, respuesta en 48 h hábiles |

### De dónde salen los números

La hora se fijó en **30 USD**. Las inscripciones son 6 o 7 horas
—Supabase, la integración y la página con clave—; las estadísticas, 5
o 6, contando instalarlas autoalojadas, marcar los eventos en los
**trece** mensajes distintos de WhatsApp que tiene el sitio, abrir el
CSP y actualizar la política de privacidad, que hoy describe con
exactitud lo que el sitio hace.

El abono equivale a dos horas. El trabajo real ronda una hora y media
promediando meses tranquilos con meses de incidente, así que el margen
está y cubre los malos.

### Tarifas para los trabajos sueltos

Con el mantenimiento al día, **20% de descuento**.

| Pedido | Normal | Abonado |
| --- | --- | --- |
| Chico, hasta 1 hora | 30 | 24 |
| Mediano, 2 o 3 horas | 60 a 90 | 48 a 72 |
| Grande, media jornada o más | desde 150 | desde 120 |

Casi todo lo que van a pedir es chico: una bio, un dato, publicar un
precio, tocar la promo del 56%. Por eso el mínimo es una hora y se
cobra por tarea, no por tiempo real.

### Decisiones técnicas que condicionan el precio

**Las herramientas van por el camino gratuito.** Supabase pago son
unos 25 USD/mes y la analítica en la nube unos 9: juntos se comen la
mitad del abono. Entonces, analítica **autoalojada** y Supabase en su
plan libre, con un pedido automático cada tanto para que el proyecto
no se duerma por inactividad. Son un par de horas más al inicio y
dejan los 60 limpios todos los meses.

**La lista de inscripciones es una página propia, no el panel de
Supabase.** El panel no cuesta horas pero es una pantalla de
programador, en inglés y con nombres técnicos: si el cliente no la
usa, se pierde el valor igual. Por eso las 3 o 4 horas de la vista
están dentro del precio.

### Lo que protege el abono

Dos cláusulas que van en la propuesta y no son letra chica:

- **Los arreglos de lo que ya existe entran; rehacer algo porque cambió
  un servicio externo, no.** Sin ese límite, una versión de Next o un
  cambio de Supabase pueden costar ocho horas cobrando sesenta dólares.
- **Al año se revisa.** Dicho desde el principio, subir el precio no es
  una discusión; dicho recién cuando se quiere subir, sí.

### Cómo plantearlo

**Al final de todo**, y en este orden, que fijó el usuario el
27/12/2026: primero se resuelve el dominio, después se les pasa el
repositorio y las cuentas, ahí se cobra el saldo de 750, y recién
entonces se propone esto. Con el saldo abierto, una propuesta nueva se
lee distinto por buena que sea.

Si dice que no a todo, no se insiste. Se vuelve a mencionar en marzo,
cuando arranquen las inscripciones y el sitio tenga movimiento de
verdad: ahí el mantenimiento se entiende solo.

### Lo que se descartó, y por qué

- **Un panel de administración completo.** El cliente edita el código
  con una guía y sabe HTML. Lo único que cambia seguido son los cupos y
  los horarios, que son cuatro renglones en `content/horarios.js`. No
  hay precios publicados en el sitio: el 56% está para que pregunten.
- **El mail automático al alumno.** El flujo real pasa por WhatsApp: la
  escuela manda el enlace y confirma por ahí mismo. No hay silencio que
  llenar.
- **El aviso automático por WhatsApp a la escuela.** Encajaría con cómo
  trabajan, pero la vía oficial exige registrar el número en la API de
  Meta y tiene costo por conversación, y los atajos no oficiales
  arriesgan el número del que vive la escuela.
- **Vender "configurar Search Console".** Es gratis y lleva veinte
  minutos. Va adentro de las estadísticas, nunca como producto.
- **Cobrar la demora disfrazada de otra cosa.** Un precio inflado es
  más frágil que un cobro directo, porque el directo se puede defender.
