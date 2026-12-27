# Pendientes

Solo lo que falta. Lo terminado se saca de acá; el historial de lo hecho
está en los commits.

Auditado contra el código, no de memoria. El grueso, al 12/09/2026; la
sección 0 y el anexo, al 20/12/2026.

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
   el material definitivo puesto. Hoy faltan 5 imágenes, todas de
   `/instituto`: el estudio, una clase, y las tres tarjetas de
   beneficios que hoy muestran bocetos. Las 38 de `/director` salieron
   de la maqueta el 26/12/2026, que las traía incrustadas. Todas están con marcador, así que entran sin tocar
   maquetado.
2. ~~Revisar la tipografía de todo el sitio.~~ **Cerrado el
   26/12/2026**: la diseñadora confirmó Archivo y no hubo que cambiar
   nada. Ver abajo.
3. **Recién después, acomodar todo lo mobile/responsive.** Es lo último,
   y a propósito: las medidas de móvil dependen de las imágenes
   definitivas —recortes, relaciones de aspecto, cuántas entran en cada
   carrusel—, así que hacerlo antes sería trabajo para rehacer.

### Punto 3 — Las etapas del móvil

**Arrancó el 27/12/2026.** El barrido completo está más abajo, en
*Lo que encontró el chequeo móvil*. El trabajo va en la rama `movil`,
que se pushea a `origin/movil` para que haya respaldo pero **no toca
`main`** hasta estar terminada: `main` alimenta la vista previa que
mira el cliente, y el móvil a medio hacer se ve peor que el de ahora.

La etapa 1 es la excepción: no es un arreglo de pantallas chicas sino
uno que vale para todos, así que va en `rediseno` y sale publicada.

| # | Etapa | Dónde | Estado |
|---|---|---|---|
| 1 | El peso: las imágenes que esquivan el optimizador, y el icono | `rediseno` | **hecha** el 27/12 |
| 2 | La escala: que ningún texto quede en 4 px | `movil` | portada y /cursos hechas |
| 3 | Los bloques que no tienen versión de móvil | `movil` | director, galería, staff y abanico |
| 4 | El dedo: zonas de toque chicas y pegadas | `movil` | puntos y botón de staff hechos |
| 5 | Los botones flotantes, que tapan cosas | `movil` | por hacer |
| 6 | Comportamiento: `hover`, `100vh`, el zoom de los campos, la lupa | `movil` | campos y `100vh` hechos |
| 7 | Repaso: barrido otra vez, y un teléfono de verdad | `movil` | por hacer |

**Corrección del plan, 27/12:** las etapas 2 y 3 son el mismo trabajo y
no se pueden separar. El móvil hoy «funciona» justamente porque la
unidad del diseño es diminuta: es la maqueta de escritorio encogida,
como una captura achicada, y por eso nada desborda y nada se lee.
Congelar la unidad —`--u: 1px`, que es lo que ya hacen carrera,
instituto y workshops— no alcanza en los nueve módulos que faltan:
todos tienen anchos o grillas medidos con ella que se irían de pantalla.
Hay que darle a cada bloque su maquetado de móvil, módulo por módulo.

**Hecho el 27/12:** la volanta de /cursos, la lista de la tarjeta de
curso, los dos textos de «Elegí tu plan» y el bloque entero del director
en la portada. Después de eso no queda texto por debajo de 11 px en la
portada ni en /cursos.

**Hecho también el 27/12:** el título del abanico oscuro, los puntos de
los carruseles —que ahora tienen 36x36 de zona de toque sin cambiar de
tamaño—, el botón de `/staff`, los campos de los formularios en 16 px y
el `100vh` del visor.

**Falta, por módulo:** `curso.module.css` (los rótulos de día, turno,
orden e incluido quedan en 10 y 11 px), `carrera.module.css` (etiqueta,
rótulo e incluye, en 11), el resto de `FichaFormacion`, `PanelCurso` y
`MosaicoGaleria`.

**Y una decisión pendiente, que no es un arreglo mecánico:** el abanico
de «Aprender haciendo» se encoge al 29% en un teléfono —las fotos de los
costados quedan en 47 px— porque está pensado para un escenario de
1250 px y cinco fotos a la vez. Agrandarlo lo hace desbordar. Lo que
hace falta es decidir qué muestra en un teléfono: probablemente una sola
foto grande con las flechas, en vez del abanico. Esto es lo que además
hace que `/carrera` baje archivos de 640 px para dibujarlos a 47.

**De los tres `100vh`, dos no eran problema:** los de la rueda viven
dentro de `@media (min-width: 60.0625rem)` y en un teléfono no se
aplican, y el de `/contacto` es un `min-height` sobre el fondo blanco,
que a lo sumo lo estira de más. El único que importaba era el del visor.

**Regla de trabajo de esta etapa:** antes de cada cambio se guarda la
huella de la página —el rectángulo de cada elemento, en escritorio y en
móvil— y después se compara. Lo que cambia en escritorio sin que se lo
haya pedido, es un error. La sonda está en el scratchpad de la sesión.

### Lo que encontró el chequeo móvil

Barrido del 27/12/2026 sobre las 16 páginas, a 390x844 con emulación
táctil, y repetido a 360x640 y acostado a 844x390.

**Lo que ya está bien, y conviene no romper:** ninguna página se corre al
costado en ningún ancho; nada se sale de los bordes; el menú abre con un
botón de 44x44 y enlaces de 66 px de alto; el `viewport` no bloquea el
zoom del visitante; la muesca del iPhone ya está contemplada en la barra
y en las ventanas; los formularios tienen `autoComplete` e `inputMode`
completos; las anclas de `/terminos` tienen `scroll-margin-top`.

**Etapa 1 — el peso.** La portada baja 2406 KB, de los cuales **2014 KB
son 28 imágenes que no pasan por el optimizador**: se sirven crudas, sin
achicar y sin AVIF, el mismo archivo para un teléfono que para un
monitor. A 1,5 Mbps son 12,5 segundos. Vienen de cuatro lugares:
`ElegiTuPlan.module.css` (el fondo `grupo.jpg`, 279 KB), `RuedaBeneficios`
(5 fotos, 184+107+79 KB), `HechoEnClase` (la cinta, 150+86+64+55 KB) y
`FichaOpinion` / `OpinionesPortada` (las fotos de las reseñas,
118+117+110+100 KB). Aparte, `app/icon.png` pesa **85 KB**: es un PNG de
512x512 y es el cuarto archivo más pesado de la portada. El resto de las
páginas van de 419 a 964 KB, que está bien.

**Etapa 2 — la escala.** El diseño mide con una unidad proporcional al
ancho (`--u`), y a 390 px esa unidad vale 0,176: un `calc(var(--u) * 24)`
da 4,2 px. La segunda variante del mismo error es `font-size: min(Xvw,
Ypx)`, que pone techo pero no piso. Son 53 declaraciones que se aplican
en móvil, 43 por debajo de 10 px. Visto en pantalla: las viñetas de
`/cursos` a 3,9 px, el párrafo del director a 4,5, su botón a 4,2, el
«¿Curso o Carrera?» a 4,9, «Elegí tu plan» a 7,3, «Aprender haciendo» a
8,7 y los pies de foto a 9. Concentrado en `curso` (9), `FichaFormacion`
(6), `carrera` (6), `EscenarioStaff`, `DirectorPortada`, `instituto` y
`workshops` (3 cada uno).

**Etapa 3 — los bloques sin versión de móvil.** El del director en la
portada es el peor: está entero en escala de escritorio, con el retrato
enorme y el rótulo «Cristian Castro» cortado y saliéndose de su recuadro.
De paso, esto es lo que hace que `/carrera` baje archivos de 640 px para
dibujarlos a 47: seis veces y media de más, en 22 imágenes.

**Etapa 4 — el dedo.** Entre 15 y 25 zonas de toque por página por debajo
de los 36 px: los 10 enlaces del pie (41x18, en todas), los puntos del
carrusel de cursos (9x9 y 20x7), el «Leer más» de las reseñas (54x20), el
«descargar el temario» del Profesional (220x**9**) y el botón de
trayectoria de `/staff` (181x16). Y entre 7 y 13 pares de cosas tocables
a menos de 8 px una de otra.

**Etapa 5 — los botones flotantes.** WhatsApp y «volver arriba» tapan
cosas que se tocan: una foto del mosaico en `/galeria` (52x52, y dos
botones a la vez cuando el teléfono está acostado), el retrato en
`/staff`, el teléfono en `/contacto` —justo el enlace que uno quiere
tocar— y un «Consultar» en `/cursos/inicial`.

**Etapa 6 — comportamiento.** 31 hojas usan `:hover` y solo 3 lo encierran
en `@media (hover: hover)`: en un teléfono el efecto queda pegado después
de tocar. Tres `height: 100vh` —contacto, el visor y la rueda— que en
móvil saltan cuando aparece y desaparece la barra del navegador; el menú
y las ventanas ya usan `dvh`. Los campos tienen letra de 15 px y Safari
hace zoom solo en cualquier campo por debajo de 16. Y la foto ampliada de
la galería usa 242 px de alto en una pantalla de 844.

**Cómo medirlo, para no perder tiempo:** Chrome en Windows no abre
ventanas de menos de 500 px, así que el ancho hay que emularlo con
`Emulation.setDeviceMetricsOverride`; y hay que recorrer la página antes
de medir, porque los bloques entran con un desvanecido al asomar y lo que
no asomó se mide como invisible.

### Punto 2 — La tipografía: resuelta

**Contestó la diseñadora el 26/12/2026: "siempre Archivo es la
tipografía".** Con eso el punto se cierra **sin tocar nada**: el sitio ya
dibuja todo con Archivo, cuerpo incluido.

Lo que el usuario veía más pesado en el diseño era un defecto de la
maqueta, no nuestro. Diez de sus once hojas declaran
`--body: "Lexend","Helvetica Neue",Arial`, pero el documento nunca carga
Lexend y *Helvetica Neue* no existe en Windows, así que esas diez caen en
**Arial**. Y como Arial no tiene peso 300 —solo Regular y Bold—, el
navegador las dibuja en 400. Nuestro Archivo sí tiene un 300 de verdad, y
se ve más fino. La portada era la excepción: `home.css` ya corregía
`--body` a Archivo, en el bloque rotulado "Medidas y colores tomados del
CSS de Figma".

Los pesos no hace falta revisarlos: la sonda de pintura compara
`fontWeight` elemento por elemento y ya daba igual en todas las páginas.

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

*No cuenta como tercero, pero conviene tenerlo presente:* **el estado de
cupo de cada turno es de muestra**, puesto para ver los tres colores. El
cliente los ajusta él mismo una vez publicado, así que no hace falta
pedírselos antes —pero sí avisarle que lo que se ve hoy no es la
disponibilidad real—. Confirmado el 26/12/2026. Está marcado en
`content/horarios.js`.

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
| **Días y horarios del Curso Profesional** | Es el paso 5b del lanzamiento. Sin ellos, su página muestra un aviso de dato pendiente en lugar de la tabla —visible para cualquiera— y el formulario pide el horario a mano en vez de ofrecer un desplegable. |
| **Duración y modalidad de los tres workshops** | Sus tarjetas muestran la chapa de «Próximamente» y un botón que pide aviso por WhatsApp. Con fechas, pasan a anunciar cuándo empiezan. |
| **Fechas de inicio de cada camada** | Es una de las dos preguntas frecuentes que no podemos responder. |
| **Que Omar revise las descripciones de los dos cursos** | La del Profesional dice "orientado a quienes buscan convertir la fotografía en su profesión" y **es incorrecta**: el curso no es solo para eso. |
| **Que Omar valide la agrupación de los temarios** | Los 50 temas son textuales; los cinco bloques de cada curso los armamos nosotros. |
| **El Instagram de Paula Olivieri** | Los otros cinco están. |
| **Fotos propias de la carrera** | Su carrusel usa las que eligió la diseñadora en la maqueta, traídas el 26/12/2026. El cliente lo dio por cerrado. Si algún día hay fotos propias de la carrera, mejor; no hace falta pedirlas. |

### Las imágenes que faltan

Con carpeta y nombre exacto en
[`public/images/README.md`](public/images/README.md).

- **Instituto** — el estudio y una clase: **2 fotos**. Es todo lo que
  queda.
- **Curso Profesional, abanico "Aprender haciendo"** — las diez ya están,
  sacadas de la maqueta el 26/12/2026, pero **a 600×750**: alcanzan para
  la miniatura y se quedan cortas al ampliar. Faltan a tamaño original,
  como las del Inicial. No es urgente: se ven bien, solo el visor queda
  chico.
- **Instituto, tarjetas de beneficios** — 3 fotos: estudio equipado,
  acompañamiento docente y apuntes. Las de hoy son bocetos.

*Eran once, después seis, y el 26/12/2026 bajaron a dos.* El salto
grande fue descubrir que **la maqueta traía incrustadas casi todas las
fotos del diseño**: de ahí salieron las 38 de `/director` —35 premios,
tres retratos y el retrato propio de Omar— y las ocho de los
encabezados de curso. No había que pedírselas a nadie.

*También se cayeron las cuatro "obras de Omar" que figuraban acá: el
diseño de diciembre no tiene sección de obra propia en `/director`, así
que esas fotos ya no van a ningún lado. Sus claves se borraron del
registro.*

*Los dos huecos que quedan sin pedir —`cursoInicial` y
`cursoProfesional`— son respaldos de las fichas que hoy usan carrusel.
No hace falta pedirlos. Y la carrera ya no necesita fotos propias: el
diseño le arma el abanico con las veinte de los dos cursos, y las
tarjetas de cada año con las del encabezado de su curso.*

### Preguntado, esperando respuesta

*Nada. La última que quedaba —el orden y los textos de los beneficios—
la contestaron el 26/12/2026 y ya está aplicada. Queda abajo, en lo
cerrado.*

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

- **El orden y los textos de los cinco beneficios.** Preguntado el
  18/12/2026, contestado el 26/12. La escuela fijó este orden:
  certificación, préstamo de equipos, estudio equipado, apuntes propios
  y acompañamiento docente. No es el del diseño, que pone el estudio
  segundo y el préstamo tercero. De los cinco textos cambiaron dos, los
  dos para más corto: préstamo pierde la frase sobre cursar sin equipo
  propio, y estudio la del portfolio. Está aplicado en
  `content/beneficios.js`, que solo lee la rueda de la portada.

  **Las cuatro tarjetas de `/instituto` siguen con el orden del
  diseño** —certificación, estudio, acompañamiento, apuntes—, porque
  son otra lista y la escuela habló de la rueda. Si conviene que vayan
  en el mismo orden, es un renglón.
- **La chapa «Aprovechá 56% OFF en la inscripción».** Vigente y
  publicada: confirmado el 26/12/2026. Vive en `content/courses.js`;
  vaciar el campo `promo` la saca de la página cuando el descuento
  termine.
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

**Consultado el 20/12/2026**, por WhatsApp al cliente, que se lo pasa a
ella. El mensaje está en el anexo, al final.

**Contestó el 26/12/2026, y las tres quedaron hechas:**

- **La tipografía:** "siempre Archivo es la tipografía". No hubo que
  cambiar nada; ver sección 0, punto 2.
- **La barra:** "la barra es transparente, el subrayado va acompañado de
  la tipografía con la variable en black. Cuando no está subrayada es
  medium y contacto está en black". **Transparente es el vidriado**, el
  glassmorphism que ya tienen diez de las once páginas; no es quitarle
  el fondo. Los pesos ya eran los que pide: 900 el activo y el de
  contacto, 500 el resto, así que ahí no había nada que hacer.

  Leído el diseño hoja por hoja: las once declaran la misma píldora
  negra de base —`background:#0d1013cc` con `blur(8px)`— y **diez la
  pisan después con el vidrio**. La portada es la única sin esa regla,
  así que se quedó con la base: de ahí que su barra sea negra y la de
  las otras diez, vidriada.

  **Decidido el 26/12/2026: queda así.** El usuario eligió no tocar la
  portada. La barra sigue copiada tal cual la escribió la diseñadora, y
  la inconsistencia —al pasar de la portada a cualquier otra página la
  barra cambia de aspecto— se mantiene a sabiendas.
- **El color de `/staff`:** "que eso lo unifique nomás". El texto sobre
  celeste pasa de `#262B30` a `#002337`, el mismo del resto del sitio.

**Lo del logo no se insiste**, por decisión del usuario el 20/12: fue en
el mismo mensaje, pero si no lo contestan, no se vuelve a pedir. Nada de
eso frena el lanzamiento —el icono de la pestaña ya funciona con el
`Logo.png` recortado y el sitio usa el `#47AEE9` del documento de
paleta—, así que queda anotado como mejora y nada más:

- **La camarita plana**, para el icono de la pestaña. Es lo único que
  falta del material gráfico: el 19/12 revisé la carpeta `recursos/`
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

## Anexo — Las consultas abiertas, para mandar por WhatsApp

**Enviado el 20/12/2026.** Queda acá por si hay que repreguntar.

No hay contacto directo con la diseñadora:
se le manda al cliente y el cliente se lo pasa a ella. Por eso va corto,
sin tablas y con negritas de WhatsApp (un asterisco). Y **en primera
persona del singular**, porque lo manda el usuario: nada de "comparamos"
ni "necesitamos". Copiar y pegar:

> Hola! Les paso unas consultas para Zaira, de la web. Son cortas:
>
> *1) La tipografía.* En el diseño, el texto de las páginas pide una
> fuente que se llama "Lexend", pero el archivo nunca la carga: solo
> carga "Archivo". Por eso diez páginas terminan viéndose con Arial y la
> home con Archivo. ¿Cuál va, Lexend o Archivo? Si es Lexend, que me
> pase los pesos y la cargo.
>
> Y atado a eso: ¿el texto va en peso 300 (más fino) o 400 (más
> sólido)? Hoy se está viendo en 400 por el tema de arriba.
>
> *2) La barra de arriba de la home es distinta a la de las otras diez
> páginas*: el fondo, el blanco de los textos y el subrayado. ¿Es a
> propósito o la igualo?
>
> *3) Un color en Staff.* El texto sobre celeste ahí es #262B30, y en
> todo el resto del sitio es #002337. ¿Lo dejo así o lo unifico?
>
> *4) Del logo me faltan tres cosas:*
>
> - Los archivos vectoriales (.svg o .ai) de las tres versiones
> - La camarita plana, de frente, sin sombra ni brillo. La que tengo es
>   la 3D y se ve mal en el iconito chiquito de la pestaña
> - Confirmar el celeste: la paleta dice #47AEE9 pero los archivos
>   tienen #00B0EC, #2CBDEF y #2EABE2
>
> Gracias!

La versión larga y técnica de la consulta sobre tipografía, por si hace
falta explicarla mejor, está en la sección 0, punto 2.
