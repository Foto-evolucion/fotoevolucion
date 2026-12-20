# Pendientes

Solo lo que falta. Lo terminado se saca de acá; el historial de lo hecho
está en los commits.

Auditado contra el código, no de memoria. El grueso, al 12/09/2026; la
sección 0 y la fila de Zaira Romero, al 20/12/2026.

**Vista previa:** https://fotoevolucion.vercel.app — publicada y
navegable, sin indexar en Google hasta el lanzamiento.

**Seguridad:** las normas del sitio, el CSP directiva por directiva y qué
tocar si se suma un servicio externo están en `seguridad.local.md`, que
es local y no se sube al repositorio.

---

## 0. En qué orden se termina el rediseño

Las once páginas del diseño están rehechas y medidas contra la maqueta.
Lo que queda se hace en este orden, que fijó el usuario el 20/12/2026:

1. **Cerrar el escritorio.** Entran las fotos reales —el usuario las va a
   ir dejando por carpetas, de a poco— y se revisa página por página con
   el material definitivo puesto. Hoy faltan 45 imágenes: la de Zaira
   Romero, 38 de `/director` (35 obras premiadas y los retratos de
   Patricia Sosa, Roberto Piazza y Sebastián Dopazo), 2 de `/instituto`
   y 4 obras de Omar. Todas están con marcador, así que entran sin tocar
   maquetado.
2. **Revisar la tipografía de todo el sitio** — pedido el 20/12/2026, para
   retomar el 21. Ver abajo.
3. **Recién después, acomodar todo lo mobile/responsive.** Es lo último,
   y a propósito: las medidas de móvil dependen de las imágenes
   definitivas —recortes, relaciones de aspecto, cuántas entran en cada
   carrusel—, así que hacerlo antes sería trabajo para rehacer.

### Punto 2 — La tipografía: qué está pasando

El usuario ve **diferencias de fuente en varios lugares del sitio**: en
el diseño "parece más una fuente negrita por momentos" y nosotros no lo
respetamos. Lo trajo el 20/12/2026 comparando el encabezado de
`/cursos`. Pidió **respetar a rajatabla lo del diseño** en fuente,
tamaño y estilo, revisando el sitio entero. **Revisado y diagnosticado
el 20/12; se resuelve el 21.**

**Los títulos no son el problema: coinciden.** Diseño y sitio dibujan
los dos con **Archivo 900**, y el mismo texto mide lo mismo en ambos
(1508,8 px contra 1508,5 px normalizando el tamaño). Eso descarta la
sospecha del `font-stretch: 125%`, que no tiene efecto en ninguno de los
dos.

**La diferencia está en el texto de cuerpo, y es de familia:**

| | Qué pide el CSS | Qué dibuja |
| --- | --- | --- |
| Diseño, diez hojas | `--body: "Lexend","Helvetica Neue",Arial,sans-serif` | **Arial** |
| Diseño, `home.css` | `--body: "Archivo",Arial,sans-serif` | **Archivo** |
| Nuestro sitio | `archivo` local, en todas | **Archivo** |

La maqueta **nunca carga Lexend** —solo le pide Archivo a Google Fonts—
y *Helvetica Neue* no existe en Windows, así que diez de las once
páginas del diseño caen en **Arial**. La portada es la excepción:
`home.css` corrige `--body` a Archivo, en un bloque rotulado "Medidas y
colores tomados del CSS de Figma".

**De ahí sale lo de la negrita.** El diseño pide el cuerpo en
`font-weight: 300`, pero **Arial no tiene 300**: solo Regular y Bold, así
que el navegador lo dibuja en **400**. Nuestro Archivo sí tiene un 300 de
verdad, y se ve más fino. Encima Arial es un 4 % más ancha que Archivo al
mismo tamaño (725,6 contra 697,7 px en la frase de prueba), y por eso los
renglones cortan en palabras distintas.

**El alcance:** 168 reglas del diseño usan `var(--body)`. En las diez
hojas que caen en Arial son unas 140; las otras 28 están en `home.css`,
donde `--body` ya es Archivo. Otras 153 reglas nombran `"Archivo"` a
mano —títulos, volantas, botones— y esas ya coinciden.

**La decisión de mañana, que es del usuario:** el 19/12 eligió *"dejar
Archivo, como está"* justamente sabiendo esto. Hay dos caminos y son
excluyentes:

1. **Literal a la maqueta:** poner Arial en el cuerpo de las diez páginas
   y Archivo en la portada. Copia lo que se ve, pero copia también un
   accidente —una fuente que la diseñadora declaró y nunca cargó— y deja
   el sitio con dos tipografías de cuerpo distintas.
2. **Literal a la intención:** Archivo en todas, como está hoy, y subir
   el peso del cuerpo de 300 a 400 para igualar el aspecto más sólido que
   el usuario ve en el diseño. Es lo que dice el único bloque de la
   maqueta que la diseñadora marcó como tomado de Figma.

Conviene **preguntarle a la diseñadora** si Lexend tenía que estar, antes
de elegir. Es la misma consulta que ya hay abierta por la barra de la
portada.

### Punto 3 — Lo que ya se sabe de móvil

La maqueta tiene **un solo corte, 960 px** (`max-width:960px` para móvil, `min-width:961px` para
escritorio), más tres retoques sueltos que viven solo en la portada —520,
600 y 700 px—. Nuestros módulos ya usan ese mismo corte, escrito
`max-width: 60rem` y `min-width: 60.0625rem`, que son exactamente 960 y
961 px. Pero tenemos **23 bloques contra los 202 del diseño**, así que la
mayor parte del móvil está por escribir. Dos trampas anotadas: en móvil
**el `!important` de la hoja global del diseño no llega**, y vale lo que
dice la hoja de cada página; y Chrome sin ventana **no baja de ~500 px de
ancho**, así que para medir pantallas angostas hay que usar un iframe
dentro de la página de la sonda.

---

## 1. Secuencia de lanzamiento

Los pasos 1 a 4 van encadenados: cada uno necesita el anterior, y el
primero está trabado esperando al cliente, así que hoy no se puede
avanzar por ahí.

El paso 5 es la excepción: no depende del dominio ni de nada técnico y
se puede hacer en cualquier momento. Lo único obligatorio es que esté
listo antes del 6, que es el que abre el sitio a Google.

### Paso 1 — Confirmar cuál es el dominio

**Bloqueante de todo lo demás.** El cliente ya lo compró, pero falta
confirmar cuál es exactamente. Todo el sitio asume
`fotoevolucion.com.ar`: el sitemap, las URLs canónicas, los datos
estructurados y el remitente de los mails. Si compraron otro, hay que
cambiarlo antes de indexar y son varios lugares.

El valor por defecto está en `content/site.js`, y se pisa con la variable
`NEXT_PUBLIC_SITIO`.

### Paso 2 — Apuntar el dominio a Vercel

En el panel de Vercel, agregar el dominio al proyecto y cargar en el
registrador los DNS que Vercel indique. Hasta que propague, el sitio
sigue respondiendo por `fotoevolucion.vercel.app`.

### Paso 3 — Configurar Resend

No se puede antes del paso 2: Resend verifica el **dominio del
remitente**, y el sitio envía desde `web@fotoevolucion.com.ar`.

1. Crear la cuenta en Resend.
2. Dar de alta el dominio y cargar los registros DNS que pida (SPF y
   DKIM). Son distintos de los de Vercel; conviven sin problema.
3. Esperar a que Resend marque el dominio como verificado.
4. Generar la API key.

**No es problema del Hotmail.** La verificación aplica al remitente,
nunca al destinatario. El correo de la escuela puede seguir siendo el
que es.

### Paso 4 — Cargar las variables de entorno en Vercel

Las seis, en Project Settings → Environment Variables. Los nombres están
en `.env.example`.

| Variable | Qué es |
| --- | --- |
| `NEXT_PUBLIC_SITIO` | El dominio definitivo, con `https://` y sin barra final |
| `NEXT_PUBLIC_WHATSAPP` | El número de la escuela, solo dígitos con código de país |
| `RESEND_API_KEY` | La clave del paso 3 |
| `CONTACTO_DESTINO` | A dónde llegan las consultas |
| `INSCRIPCION_DESTINO` | A dónde llegan las inscripciones |
| `NEXT_PUBLIC_INDEXAR` | Se deja **sin cargar** hasta el paso 6 |

Después de cargarlas hay que volver a desplegar: las variables se leen en
tiempo de compilación, no de ejecución.

### Paso 5 — Sacar los textos de prueba

*No depende de los anteriores. Se puede hacer hoy.*

Son dos, y ninguno puede quedar a la vista el día del lanzamiento.

**a) Las bios del staff.**

**Cinco** de los seis integrantes tienen un texto que empieza con "Bio de
prueba", cargado para ver el diseño. Hay que reemplazarlo por las bios
reales o quitarlo. Está marcado con un aviso en `content/personas.js`.

Omar ya no está en esa lista: su bio real se cargó el 09/09 a partir de
su CV, y son 48 palabras.

Desde que `/staff` sigue el diseño nuevo, tiene **226 palabras de
contenido propio** —323 contando la navegación y el pie, que se repiten
en todas las páginas—. Eran 351: el diseño no trae el bloque "Cómo
trabaja el equipo" que tenía la versión anterior.

De esas 226, **125 son los cinco textos de prueba**. Quitarlos sin
reemplazo deja la página en 101, que para Google no es nada. **Con las
bios reales el problema se resuelve solo**; sacarlas en seco dejó de ser
una salida razonable, porque ahora son más de la mitad de lo que la
página dice.

Las seis fichas están todas en el documento que llega al navegador,
aunque se vea una: el carrusel las muestra de a una, no las esconde de
Google.

De paso se fueron los dos enlaces internos que esa página le daba a
`/galeria` y a `/cursos`: hoy el cuerpo de `/staff` solo enlaza a
`/director`. Es lo que pide el diseño. Si al final hace falta recuperar
ese enlazado, el lugar natural es el pie o la ficha de cada integrante,
no un bloque que el diseño no tiene.

Los números salen de contar el HTML que genera `next build`, no los
archivos de contenido: así incluyen también el texto que los componentes
escriben a mano.

**b) El aviso de días y horarios del Curso Profesional.**

La ficha del Profesional muestra la sección "Días y horarios" con un
recuadro punteado que dice *"Pendiente: faltan los días y horarios de
este curso"*. **Lo ve cualquiera que entre.**

Está así a propósito: con la sección siempre presente, las dos fichas de
curso tienen la misma estructura y el fondo de Certificación deja de
cambiar de una a la otra. Antes la sección aparecía solo si el curso
tenía horarios, y eso hacía que la página se viera distinta según un dato
que todavía no llegó.

Si los horarios llegan antes del lanzamiento, el aviso **desaparece
solo**: alcanza con cargarlos en `content/horarios.js`. Si no llegan, hay
que reemplazar ese texto por una línea neutra —algo como "consultanos por
los días disponibles"— antes de abrir el sitio a Google.

### Paso 6 — Habilitar la entrada a Google

Recién cuando los cinco anteriores estén hechos: cargar
`NEXT_PUBLIC_INDEXAR=true` en Vercel y volver a desplegar.

Eso cambia dos cosas a la vez: el `robots.txt` pasa de bloquear todo a
permitir, y las páginas dejan de mandar `noindex, nofollow`. Ver
`lib/indexacion.js`.

### Paso 7 — Comprobar, ya publicado

- **Los dos formularios**, mandando uno de prueba de cada uno y
  confirmando que llega. Es lo único que no se puede probar antes.
- **El sitemap**, entrando a `/sitemap.xml`: tienen que salir 13 URLs con
  el dominio nuevo, no con el de Vercel.
- **Search Console**: dar de alta la propiedad y enviar el sitemap.
- **La ficha de Google Business**: que apunte al dominio nuevo.
- **HSTS con `preload`**, una vez que el dominio esté firme y andando.
  Hoy va sin eso a propósito, porque inscribe el dominio en una lista que
  los navegadores traen de fábrica y salir lleva meses. Ver
  `seguridad.local.md`.

---

## 2. Falta contenido del cliente

### Pedido el 29/08, en un solo mensaje

| Qué | Por qué importa |
| --- | --- |
| **Bios de los cinco docentes** | Es el paso 5a del lanzamiento. La de Omar ya está; faltan las otras cinco. Sin ellas hay que sacar los textos de prueba y `/staff` queda en 101 palabras, que no es nada. |
| **Foto propia de Omar** | Hoy su página usa el retrato del equipo. |
| **Días y horarios del Curso Profesional** | Es el paso 5b del lanzamiento. Sin ellos, su página muestra un aviso de dato pendiente en lugar de la tabla —visible para cualquiera— y el formulario pide el horario a mano en vez de ofrecer un desplegable. |
| **Duración y modalidad de los tres workshops** | Sus tarjetas muestran la chapa de «Próximamente» y un botón que pide aviso por WhatsApp. Con fechas, pasan a anunciar cuándo empiezan. |
| **Fechas de inicio de cada camada** | Es una de las dos preguntas frecuentes que no podemos responder. |
| **Que Omar revise las descripciones de los dos cursos** | La del Profesional dice "orientado a quienes buscan convertir la fotografía en su profesión" y **es incorrecta**: el curso no es solo para eso. |
| **Que Omar valide la agrupación de los temarios** | Los 50 temas son textuales; los cinco bloques de cada curso los armamos nosotros. |
| **El Instagram de Paula Olivieri** | Los otros cinco están. |
| **Fotos propias de la carrera** | Hoy su carrusel combina material de los dos niveles, que es lo más honesto sin fotos propias. |

### Las once imágenes

Con carpeta y nombre exacto en
[`public/images/README.md`](public/images/README.md).

- **Obra de Omar Perera** — 4 fotos
- **Instituto** — el estudio y una clase: 2 fotos

*Eran once. Bajaron a seis cuando `/instituto` pasó a seguir el diseño:
esa página ya no tiene ni archivo histórico ni sección de equipamiento,
así que las tres del archivo y las cuatro de equipos dejaron de hacer
falta. En su lugar entró una foto de clase, que el diseño sí pide.*

*El registro de `content/imagenes.js` todavía tiene sus seis claves
—`institutoArchivo1`, `institutoArchivo2` y `equipo1` a `equipo4`—, ya
sin uso. Conviene borrarlas en la limpieza final, no antes: `/carrera` y
`/director` están sin rehacer y puede que alguna vuelva a servir.*

*Los otros tres huecos —`carrera`, `cursoInicial` y `cursoProfesional`—
son respaldos de las fichas que hoy usan carrusel. No hace falta
pedirlos.*

Eran seis obras de Omar: las dos primeras se cargaron el 09/09, así que
quedan cuatro.

**Además de las fotos, para esas cuatro hace falta una línea de qué es
cada una.** Hoy las cuatro comparten el mismo texto, "Fotografía de
autoría de Omar Perera". Las dos que ya están tienen el suyo propio
—"Cobertura de prensa" y "Fotografía de recitales"—, igual que las doce
fotos de los cursos, que se nombraron una por una el 01/09. Alcanza con
el nombre corto de la disciplina.

### Preguntado, esperando respuesta

- **Qué texto va en dos beneficios.** Preguntado el 18/12/2026. El diseño
  de diciembre trae, para Apuntes propios, "Material de estudio elaborado
  por nuestros docentes para cada curso", y para el quinto beneficio
  "Acompañante docente: un docente que te guía y te da devoluciones en
  cada trabajo".

  Pero en septiembre la escuela corrigió justamente esos dos, y lo que
  está cargado hoy es su corrección: "Material didáctico desarrollado por
  la escuela a partir de la experiencia de sus docentes, como apoyo
  teórico de las clases", y "Acompañamiento docente", con otro nombre.

  O sea que el diseño parte de los textos viejos. Hasta que la escuela
  conteste **queda lo que ellos corrigieron**, que es más nuevo. Si
  responden que prefieren los del diseño, se cambian en
  `content/beneficios.js` y nada más: la rueda de la portada los lee de
  ahí.

### Sin pedir todavía

- **Los textos de WhatsApp de las otras nueve páginas.** El 12/09 pasaron
  los cinco de la portada y ya están cargados. Pero la barra, el flotante
  y el pie aparecen en las diez páginas: en el resto siguen con el texto
  anterior, que dice desde qué página se escribe pero es el mismo para los
  tres botones. Faltan los de Cursos, Carrera, Workshops, Galería, Staff,
  Instituto y Contacto. La estructura ya está hecha, es solo cargar los
  textos.

- **Acortar el rol de Manuel Perera.** "Fotógrafo profesional y
  administrador general" es el único que se parte en dos líneas y obliga
  a reservar el doble de alto en las seis fichas. Con algo tipo
  "Fotógrafo y administrador" se recuperan unos 20px por tarjeta. Es una
  mejora de diseño, no un bloqueante.

- **Qué diferencia a la Carrera.** La página tiene el mapa de los dos
  años, que muestra la progresión de un nivel al otro, pero sigue sin
  haber un argumento que aplique solo al recorrido completo. Falta
  averiguar si existe alguno: ¿hay descuento por anotarse a los dos años
  juntos? ¿prioridad de cupo para el segundo? ¿sigue el mismo grupo?
  ¿hay acompañamiento de portafolio a lo largo de los dos años? Si no
  existe ninguno, la Carrera no es un producto sino una forma de contar
  el recorrido, y convendría que sea una sección dentro de `/cursos` en
  lugar de una página propia.

### Cerrado, no hace falta volver a preguntar

- **Los precios no se publican.** Confirmado el 29/08.
- **El Curso Inicial Avanzado no se publica**, es manejo interno. Ya está
  bien resuelto: su página de inscripción existe pero no se indexa ni se
  enlaza desde ningún lado, así que solo llega quien recibe el link de la
  escuela.
- **Especialización**: dejaron de darlo. No se toca hasta que avisen si
  vuelve.

De las cuatro preguntas frecuentes que no podíamos responder, esas dos se
cerraron y las otras dos se destraban con datos que ya están en el pedido
del 29/08. Anotadas en `content/faq.js`.

---

## 3. Falta del diseñador

El mensaje redactado está en el anexo, al final.

- **La camarita plana**, para el icono de la pestaña. Es lo único que
  falta del material gráfico: el 19/12 revisamos la carpeta `recursos/`
  entera —logos, personaje e íconos— y todo lo demás ya está en uso. Ver
  `recursos/LEEME.md`. El 31/08 se puso
  `Logo.png` recortado, así que hay icono y se ve bien; pero sigue siendo
  el render 3D, y la sombra y el resplandor a 32 píxeles se convierten en
  manchas grises. Con una versión plana mejora. La imagen para compartir
  por WhatsApp sí está resuelta.
- **Los logos en SVG**, para que se vean nítidos en cualquier pantalla.
- **Confirmar el celeste.** El documento de paleta dice `#47AEE9` pero
  los archivos usan otros tres valores. Hoy el sitio usa el del
  documento, así que el logo y los botones no coinciden del todo.
- **El texto sobre el celeste, en `/staff`, es otro.** En todo el sitio el
  texto de un botón celeste es la tinta azulada `#002337`; en `/staff` el
  diseño usa el negro de las franjas, `#262b30`. Está copiado tal cual. La
  diferencia casi no se ve, pero son dos colores distintos para lo mismo:
  falta saber si es a propósito.

---

## 4. Decisiones pendientes

| Decisión | Qué implica |
| --- | --- |
| **La barra de la portada es distinta a la del resto** | Medido ruta por ruta contra la maqueta, son **tres** diferencias, y todas van en el mismo sentido. Fondo de la píldora: en la portada un negro sólido al 80 % con desenfoque de 8 px y sin sombra; en las otras diez, vidrio translúcido con desenfoque de 18 px, saturación 1,6 y sombra. Color del ítem no activo: blanco pleno en la portada, blanco al 70 % en las otras diez. Subrayado del ítem activo: a 7 px del texto en la portada, a 6 px en las otras diez. La hoja de la portada es la primera que escribió la diseñadora y quedó sin los ajustes que vinieron después. Está copiado tal cual, con la clase `.portada` en `components/layout/Navbar.module.css`. **El visitante lo ve:** la barra cambia de aspecto al pasar de la portada a cualquier otra página. Falta preguntarle a la diseñadora si es a propósito o si la portada tiene que ponerse al día con las demás. |
| **El diseño muestra siete integrantes y nosotros tenemos seis** | El escenario de `/staff` trae en el diseño una séptima ficha, Zaira Romero, *Diseñadora Gráfica*, con bio propia y su Instagram — es quien hizo el sitio. Las seis personas que figuran hoy son las que mandó la escuela. **Resuelto el 20/12/2026: va.** El usuario confirmó que el pendiente de `/staff` era justamente sumarla, y que **pasa su foto más adelante**; hasta que llegue queda con marcador, igual que el resto del material. Entra sola: alcanza con sumarla a `content/personas.js` y poner su retrato; el carrusel y el contador se acomodan al número que haya. Con ella el equipo llega a siete, que además es el número que el carrusel necesita para que la foto que deja de ser la grande no cruce la pantalla —con seis salta, está en la bitácora—. |
| **El gris secundario no pasa contraste** | `--texto-suave` es `#7a848d` y sobre el fondo claro da **3,20:1**, cuando la norma pide 4,5. Lo usan **27 reglas en 16 archivos**. El primer valor del mismo tono que pasaría es `#636b72`, con 4,56:1 — pero eso es salirse de la paleta del cliente, que fue una instrucción explícita. |
| **El celeste sobre fondo claro tampoco pasa** | `#47aee9` sobre `#e8ecee` da **2,08:1**. Lo llevan los eyebrows y las etiquetas de dato (DURACIÓN, CURSADA, MODALIDAD), que son chicas y en mayúsculas, así que no entran en la excepción de texto grande. Sobre fondo oscuro no hay problema: ahí da 5,78:1. Mismo dilema que el gris: el color es el que pidió el cliente. Conviene decidirlo a conciencia y no por omisión. |
| **Sumar una pregunta sobre precios** | Ahora que sabemos que no se publican, conviene una que diga "consultá por WhatsApp y te pasamos los valores". Hoy no hay ninguna, y "cuánto sale" es la duda número uno: mejor responderla derivando que dejarla en silencio. |
| **Nombrar los partidos vecinos en el resto de los textos** | Ituzaingó, Haedo y Ramos Mejía ya están en los datos estructurados y también en el texto visible de `/galeria`. Falta decidir si conviene nombrarlos además en la portada, `/cursos` o `/contacto`. Sería una frase honesta, no páginas por localidad. |
| **Duplicados en los Términos** | En "Curso inicial" y "Curso inicial avanzado" los puntos 6 y 7 son idénticos; en "Curso profesional", el 16 y el 17. Se muestran tal cual: no corregimos un texto legal por nuestra cuenta. |
| **Encabezado de los Términos** | Los tres dicen *"completá solo cuando vayas a ¡Realizar el pago!"*, pero la web no procesa pagos. |
| **Términos en `noindex`, política no** | Los Términos no se indexan y la Política de Privacidad sí. Si los Términos se van a poder leer desde el pie, conviene que Google los vea. Decidir junto con la revisión legal. |
| **Revisión legal** | La política de privacidad describe con exactitud lo que el sitio hace, pero hay datos sensibles de por medio. |
| **La especialidad de Omar, escrita de tres formas** | En `content/personas.js` figura como "Director de la escuela y fotógrafo profesional" en el objeto del director y como "Director y fotógrafo profesional" en la ficha del equipo. Hay una **tercera copia** en el `alt` de `directorRetrato`, en `content/imagenes.js`, que repite a mano la segunda y lleva un comentario avisando que hay que cambiar las dos juntas. No rompe nada, pero es la misma persona descripta distinto en tres lugares. Decidida la redacción, conviene que salga de un solo lado. |

---

## 5. Deuda técnica

Nada de esto rompe el sitio hoy. Está anotado para que no se pierda.

| Qué | Estado |
| --- | --- |
| **Dos vulnerabilidades en PostCSS** | Entra como dependencia de Next 15.5.24. Verificado el 10/09 con `npm audit --omit=dev`: las cuenta como 1 alta y 1 moderada, desglosadas en cuatro avisos —uno de XSS al serializar CSS y tres de lectura de archivos `.map` vía `sourceMappingURL` en comentarios—. En la práctica no afectan: todos dependen de procesar CSS controlado por un atacante, y acá el único CSS que se procesa es el nuestro, en tiempo de compilación. Corregirlas exige subir a `next@16.3.4`, que es cambio mayor. |
| **El límite por IP es en memoria** | En Vercel cada instancia serverless tiene la suya, así que el límite es por instancia y se reinicia en cada despliegue. Alcanza para el volumen de una escuela. Si llega spam en serio, se reemplaza por Upstash sin tocar a quien lo llama. Documentado en `lib/rate-limit.js`. |
| **`script-src` lleva `'unsafe-inline'`** | Es la parte floja del CSP. Firmarlo con un nonce obliga a renderizar las páginas en cada visita en lugar de servirlas desde el CDN, y para 18 páginas fijas sin contenido de usuarios cuesta más de lo que cubre. Decisión tomada, no olvido. Explicación completa en `next.config.mjs` y en `seguridad.local.md`. |

---

## Anexo — Qué preguntarle a la diseñadora

Redactado el 20/12/2026. Junta todo lo que tenemos abierto con ella: la
tipografía —que es lo que frena—, la barra de la portada, un color de
`/staff` y los tres pedidos del logo. Copiar y pegar tal cual:

> Hola Zaira! Terminamos de pasar el diseño a la web y nos quedaron
> algunas dudas para cerrar. Van todas juntas así te las sacás de encima
> de una.
>
> **1. La tipografía del texto (esta es la importante).**
>
> En el CSS, diez de las once páginas declaran el cuerpo así:
>
> `--body: "Lexend", "Helvetica Neue", Arial, sans-serif`
>
> pero el documento solo carga **Archivo** desde Google Fonts, nunca
> Lexend. Y *Helvetica Neue* no existe en Windows. O sea que, en los
> hechos, esas diez páginas se están viendo con **Arial**, que es el
> último de la lista.
>
> La excepción es la home: ahí el CSS dice
> `--body: "Archivo", Arial, sans-serif`, en un bloque que tiene el
> comentario *"Medidas y colores tomados del CSS de Figma"*. Así que la
> home sí se ve con Archivo y las otras diez no.
>
> Lo que necesitamos saber: **¿el cuerpo va en Lexend o en Archivo?**
>
> - Si va **Lexend**, pasanos los pesos que usaste y la cargamos.
> - Si va **Archivo** —que es lo que dice el bloque de Figma—, lo
>   dejamos en todas y queda parejo.
>
> Y una segunda, atada a la primera: el CSS pide el cuerpo en **peso
> 300**. Arial no tiene 300 —solo Regular y Bold—, así que el navegador
> lo está dibujando en **400**, más sólido. Archivo sí tiene un 300 de
> verdad, que se ve bastante más fino. **¿Qué peso querés para el
> cuerpo, 300 o 400?** Te lo preguntamos porque si elegimos mal, el
> texto del sitio entero va a verse más liviano que tu diseño.
>
> **2. La barra de navegación de la home es distinta a la de las otras
> diez páginas.** Comparamos ruta por ruta y son tres diferencias, todas
> para el mismo lado:
>
> | | Home | Las otras diez |
> | --- | --- | --- |
> | Fondo de la píldora | Negro sólido al 80 %, desenfoque 8 px, sin sombra | Vidrio translúcido, desenfoque 18 px, saturación 1,6, con sombra |
> | Ítem no activo | Blanco pleno | Blanco al 70 % |
> | Subrayado del activo | A 7 px del texto | A 6 px |
>
> Lo copiamos tal cual, así que hoy la barra cambia de aspecto cuando
> pasás de la home a cualquier otra página. **¿Es a propósito, o la home
> quedó con una versión anterior y hay que ponerla al día?**
>
> **3. Un color en Staff.** En todo el sitio, el texto sobre celeste es
> la tinta azulada `#002337`; en Staff usás `#262B30`, el negro de las
> franjas. La diferencia casi no se nota, pero son dos colores distintos
> para lo mismo. **¿Lo dejamos como está o lo unificamos?**
>
> **4. Tres cosas del logo**, que son las que ya te habíamos pedido:
>
> - **Los vectoriales.** Los `.svg` (o los `.ai` / `.eps` de origen) de
>   las tres versiones: el horizontal con la camarita, el logotipo solo
>   letras, y la camarita sola. Con el vectorial se ve nítido en
>   cualquier pantalla y pesa mucho menos que el PNG.
> - **Una camarita plana.** La que tenemos es el render 3D: inclinada,
>   con sombra y resplandor celeste. En grande se ve bárbara, pero para
>   el iconito de la pestaña del navegador —que mide unos 32 píxeles— la
>   sombra y el brillo se vuelven manchas grises. Necesitaríamos la
>   misma camarita de frente, plana, sin sombra ni resplandor.
> - **Confirmar el celeste.** El documento de paleta dice `#47AEE9`,
>   pero los archivos usan otros tres: el cuadrito de la guía de estilo
>   es `#00B0EC`, el logo horizontal `#2CBDEF` y el logo solo letras
>   `#2EABE2`. Necesitamos saber cuál es el bueno para que el logo y los
>   botones del sitio coincidan.
>
> Bonus, si llegás: el negro del "Logo Solo Letras" es `#1B1B1B`, un
> gris neutro, en vez del `#262B30` de la paleta. Si lo podés
> re-exportar en paleta, mejor.
>
> Gracias!
