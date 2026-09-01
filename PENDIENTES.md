# Pendientes

Solo lo que falta. Lo terminado se saca de acá, salvo el registro del
final, que está para no repetir trabajo ya hecho.

Auditado contra el código, no de memoria. Al 01/09/2026.

**Vista previa:** https://fotoevolucion.vercel.app — publicada y
navegable, sin indexar en Google hasta el lanzamiento.

---

## 1. Antes de publicar

Nada de esto corre: el sitio sale con `noindex, nofollow` en todas las
páginas y el `robots.txt` bloquea todo, así que hoy es una maqueta que
solo ve quien tiene el link. Pero ninguna de las dos cosas puede quedar
así el día que se indexe.

### Las bios de prueba

Los seis docentes tienen un texto que empieza con "Bio de prueba", que
se cargó para ver el diseño. Hay que reemplazarlo por las bios reales o
quitarlo. Está marcado con un aviso en `content/personas.js`.

### El CSP está en modo informe

`next.config.mjs` manda `Content-Security-Policy-Report-Only`: avisa en
la consola del navegador lo que bloquearía, sin bloquear nada. Hay que
navegar el sitio con la consola abierta, confirmar que no aparecen
violaciones, y recién ahí cambiar la clave a `Content-Security-Policy` a
secas. Mientras siga en modo informe no protege de nada.

---

## 2. Lo que bloquea el lanzamiento

### El dominio, sin asignar

**El cliente ya lo tiene comprado**; falta apuntarlo al sitio, y eso se
hace más adelante.

Queda una cosa por confirmar: **cuál es exactamente el dominio que
compraron.** Todo el sitio asume `fotoevolucion.com.ar` —el sitemap,
las URLs canónicas, los datos estructurados y el remitente de los
mails—. Si compraron otro, hay que cambiarlo antes de indexar, y son
varios lugares.

Cuando se asigne: cargar `NEXT_PUBLIC_SITIO` con el dominio real y
poner `NEXT_PUBLIC_INDEXAR=true`, que es lo que habilita la entrada a
Google.

### Resend, atado al dominio

El código de envío está completo: validación compartida, límite por IP,
trampa anti-spam y los dos Route Handlers. El destino ya está cargado
(`foto-escuela@hotmail.com`).

Lo que falta es el remitente. Se envía desde `web@fotoevolucion.com.ar`
y Resend exige verificar ese dominio con registros DNS. **No es
problema del Hotmail:** la verificación aplica al remitente, nunca al
destinatario.

Cuando el dominio esté asignado: crear la cuenta, cargar los DNS que indique, y
poner `RESEND_API_KEY`, `CONTACTO_DESTINO` e `INSCRIPCION_DESTINO` en
Vercel. Mientras tanto los formularios muestran un aviso claro y
ofrecen WhatsApp, así que nada queda roto.

---

## 3. Falta contenido del cliente

### Todo pedido el 29/08, en un solo mensaje

| Qué | Por qué importa |
| --- | --- |
| **Bios de los docentes** | Sin ellas /staff tiene 151 palabras y para Google es una página vacía. Hoy muestra 327, pero con los textos de prueba del punto 1. |
| **Foto propia de Omar** | Hoy usa la del equipo. |
| **Días y horarios del Curso Profesional** | Sin ellos su página no muestra la tabla de cursada, y el formulario pide el horario a mano en vez de ofrecer un desplegable. |
| **Duración y modalidad de los tres workshops** | Sus fichas no muestran la línea de duración y el botón solo invita a consultar. |
| **Fechas de inicio de cada camada** | Es una de las dos preguntas frecuentes que no podemos responder. |
| **Que Omar revise las descripciones de los dos cursos** | La del Profesional dice "orientado a quienes buscan convertir la fotografía en su profesión" y **es incorrecta**: el curso no es solo para eso. |
| **Que Omar valide la agrupación de los temarios** | Los 50 temas son textuales; los cinco bloques de cada curso los armamos nosotros. |
| **El Instagram de Paula Olivieri** | Los otros cinco están. |
| **Fotos propias de la carrera** | Hoy su carrusel combina material de los dos niveles, que es lo más honesto sin fotos propias. |

**Las trece imágenes**, con carpeta y nombre en
[`public/images/README.md`](public/images/README.md):

- **Obra de Omar Perera** — 6 fotos
- **Instituto** — estudio, aula, archivo: 3 fotos
- **Equipamiento** — lentes, luces, edición: 4 fotos

*(El registro tiene dieciséis huecos, pero tres son respaldos de las
fichas de curso que hoy usan carrusel. No hace falta pedirlos.)*

*(Las obras de Omar pasaron de dos a seis el 01/09. Con solo dos había
que repetir las mismas en la portada y en /director. Ahora /director
muestra las seis y la portada adelanta las dos primeras, asomando en las
esquinas del retrato.)*

### Pedido antes, todavía sin respuesta

- **La trayectoria de Omar.** Sin ella su página no muestra esa
  sección, y los botones dicen "Conocé al director" en vez de "Conocé
  su trayectoria". El texto vuelve solo al cargarla.

### Sin pedir todavía

- **Acortar el rol de Manuel Perera.** "Fotógrafo profesional y
  administrador general" es el único que se parte en dos líneas y
  obliga a reservar el doble de alto en las seis fichas. Con algo tipo
  "Fotógrafo y administrador" se recuperan unos 20px por tarjeta. Es
  una mejora de diseño, no un bloqueante.

### Preguntas frecuentes: qué se cierra con lo pedido

Eran cuatro dudas habituales sin responder. Dos se destraban con datos
que ya están en el pedido del 29/08 —las fechas de inicio y los días
del Profesional— y las otras dos las cerró el cliente ese mismo día:

- **Los precios no se publican.**
- **El Curso Inicial Avanzado no se publica**, es manejo interno. Ya
  está bien resuelto sin haberlo buscado: su página de inscripción
  existe pero no se indexa ni se enlaza desde ningún lado, así que solo
  llega quien recibe el link de la escuela.

Anotadas en `content/faq.js`.

### Especialización, fuera de alcance

Dejaron de darlo. No se toca hasta que avisen si vuelve o si quieren
armar algo nuevo con eso.

### Qué diferencia a la Carrera — sin preguntar todavía

La página mejoró: ahora tiene el mapa de los dos años, que muestra la
progresión de un nivel al otro. Pero sigue sin haber un argumento
concreto que aplique solo al recorrido completo.

Falta averiguar si existe alguno:

- ¿Hay **descuento** por anotarse a los dos años juntos?
- ¿Hay **prioridad de cupo** para el segundo año?
- ¿Sigue **el mismo grupo** de un nivel al otro?
- ¿Hay **acompañamiento de portafolio** a lo largo de los dos años?

Si no existe ninguno, la Carrera no es un producto sino una forma de
contar el recorrido, y convendría que sea una sección dentro de
`/cursos` en lugar de una página propia.

---

## 4. Falta del diseñador

El pedido redactado está al final de este documento.

- **La camarita plana**, para el icono de la pestaña. El 31/08 se puso
  `Logo.png` recortado, así que hay icono y se ve bien; pero sigue
  siendo el render 3D, y la sombra y el resplandor a 32 píxeles se
  convierten en manchas grises. Con una versión plana mejora. La imagen
  para compartir por WhatsApp sí está resuelta.
- **Los logos en SVG**, para que se vean nítidos en cualquier pantalla.
- **Confirmar el celeste.** El documento de paleta dice `#47AEE9` pero
  los archivos usan otros tres valores. Hoy el sitio usa el del
  documento, así que el logo y los botones no coinciden del todo.

---

## 5. Decisiones de David

| Decisión | Qué implica |
| --- | --- |
| **El gris secundario no pasa contraste** | `--texto-suave` es `#7a848d` y sobre el fondo claro da **3,20:1**, cuando la norma pide 4,5. El trabajo de color del 31/08 lo bajó de 53 usos a **24**, porque el texto principal pasó a negro y el gris quedó solo para lo accesorio. El problema sigue, pero afecta menos texto. El primer valor del mismo tono que pasaría es `#636b72`, con 4,56:1 — pero eso es salirse de la paleta del cliente, que fue una instrucción explícita. |
| **El celeste sobre fondo claro tampoco pasa** | `#47aee9` sobre `#e8ecee` da **2,08:1**. Lo llevan los eyebrows y las etiquetas de dato (DURACIÓN, CURSADA, MODALIDAD), que son chicas y en mayúsculas, así que no entran en la excepción de texto grande. Sobre fondo oscuro no hay problema: ahí da 5,78:1. Es el mismo dilema que el gris: el color es el que pidió el cliente. Vale la pena decidirlo a conciencia y no por omisión. |
| **Sumar una pregunta sobre precios** | Ahora que sabemos que no se publican, conviene una que diga "consultá por WhatsApp y te pasamos los valores". Hoy no hay ninguna, y "cuánto sale" es la duda número uno: mejor responderla derivando que dejarla en silencio. |
| **Nombrar los partidos vecinos en los textos** | Ituzaingó, Haedo y Ramos Mejía ya están en los datos estructurados, pero Google le da más peso a lo que se lee en la página. Sería una frase honesta, no páginas por localidad. |
| **Duplicados en los Términos** | En "Curso inicial" y "Curso inicial avanzado" los puntos 6 y 7 son idénticos; en "Curso profesional", el 16 y el 17. Se muestran tal cual: no corregimos un texto legal por nuestra cuenta. |
| **Encabezado de los Términos** | Los tres dicen *"completá solo cuando vayas a ¡Realizar el pago!"*, pero la web no procesa pagos. |
| **Revisión legal** | La política de privacidad describe con exactitud lo que el sitio hace, pero hay datos sensibles de por medio. |

---

## 6. Deuda técnica

Nada de esto rompe el sitio hoy. Está anotado para que no se pierda.

| Qué | Estado |
| --- | --- |
| **Dos vulnerabilidades en PostCSS** | Entra como dependencia de Next 15.5.24. En la práctica no afectan: son sobre procesar CSS controlado por un atacante, y acá el único CSS que se procesa es el nuestro, en tiempo de compilación. Corregirlas exige subir a Next 16, que es cambio mayor. |
| **El límite por IP es en memoria** | En Vercel cada instancia serverless tiene la suya, así que el límite es por instancia y se reinicia en cada despliegue. Alcanza para el volumen de una escuela. Si llega spam en serio, se reemplaza por Upstash sin tocar a quien lo llama. Documentado en `lib/rate-limit.js`. |
| **`heroFoto` no tiene regla** | En `app/director/page.js` se usa `estilos.heroFoto` y esa clase no existe en el CSS. Puede ser un envoltorio que nunca necesitó estilo, o —como pasó con `directorFoto` en la portada— otro pedazo del boceto que se perdió en la migración. Sin revisar. |
| **`script-src` lleva `'unsafe-inline'`** | Es la parte floja del CSP. Firmarlo con un nonce obliga a renderizar las páginas en cada visita en lugar de servirlas desde el CDN, y para 18 páginas fijas sin contenido de usuarios ese cambio cuesta más de lo que cubre. Anotado como decisión tomada, no como olvido. La explicación completa está en `next.config.mjs`. |

---

## 7. Qué se hizo el 31/08 y el 01/09

Cuarenta commits. Resumido, para no repetir trabajo:

- **La paleta.** El sitio quedó con los cuatro colores del cliente y
  ninguno más: se eliminaron los grises y celestes inventados, las
  opacidades que hacían rendir un color distinto del declarado, y los
  tokens sin uso. El celeste marca dos cosas y solo dos: los eyebrows y
  las etiquetas que nombran un dato.
- **El hero.** Velo más oscuro, los puntos del carrusel dentro de la
  foto, y reposicionado para que entre de 640 a 1080 de alto.
- **La portada.** Se sacó la sección de la cita, subieron Instituto y
  "Por qué elegirnos", y las tarjetas de beneficios pasaron a formato
  acostado.
- **Las galerías.** La de la portada amplía al hacer clic; `/galeria`
  pasó a cuatro por fila; la obra del director usa el mismo componente,
  en dos filas de tres, y ocupa 56% menos de alto.
- **Los títulos de sección.** El tope de ancho estaba pensado para la
  bajada y partía los títulos en tres renglones.
- **Las miniaturas del director** volvieron del boceto, con placeholder
  hasta que lleguen las fotos.
- **SEO.** La sección se llama Staff en todos lados, las páginas de
  curso tienen imagen de vista previa, la política entró al sitemap.
- **Seguridad.** La dirección de correo salió de todo lo que se sirve al
  navegador —HTML, payload de React, bundles y JSON-LD—, y se sumaron
  CSP y HSTS.

---

## Qué pedirle al diseñador

Copiar y pegar tal cual:

> Hola! Para la web nueva necesitaríamos tres cosas del logo:
>
> **1. Los archivos vectoriales.** Los `.svg` (o los `.ai` / `.eps` de
> origen) de las tres versiones: el logo horizontal con la camarita, el
> logotipo solo letras, y la camarita sola. Con el vectorial el logo se
> ve nítido en cualquier pantalla y pesa mucho menos que el PNG.
>
> **2. Una versión plana de la camarita.** La que tenemos es un render
> 3D: está inclinada, con sombra y un resplandor celeste. Se ve muy
> bien en grande, pero para el iconito de la pestaña del navegador (que
> mide unos 32 píxeles) la sombra y el brillo se convierten en manchas
> grises. Necesitaríamos la misma camarita pero de frente, plana, sin
> sombra ni resplandor.
>
> **3. Confirmar el celeste.** El documento de paleta dice `#47AEE9`,
> pero los archivos usan otros tres valores: el cuadrito de la guía de
> estilo es `#00B0EC`, el logo horizontal es `#2CBDEF` y el logo solo
> letras es `#2EABE2`. Necesitamos saber cuál es el correcto para que
> el logo y los botones del sitio coincidan.
>
> Bonus: el negro del "Logo Solo Letras" es `#1B1B1B`, un gris neutro,
> en vez del `#262B30` de la paleta. Si pueden re-exportarlo en paleta,
> mejor.
