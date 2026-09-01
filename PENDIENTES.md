# Pendientes

Solo lo que falta. Lo terminado se saca de acá; el historial de lo hecho
está en los commits.

Auditado contra el código, no de memoria. Al 01/09/2026.

**Vista previa:** https://fotoevolucion.vercel.app — publicada y
navegable, sin indexar en Google hasta el lanzamiento.

**Seguridad:** las normas del sitio, el CSP directiva por directiva y qué
tocar si se suma un servicio externo están en `seguridad.local.md`, que
es local y no se sube al repositorio.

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

### Paso 5 — Sacar las bios de prueba

*No depende de los anteriores. Se puede hacer hoy.*

Los seis integrantes del equipo tienen un texto que empieza con "Bio de
prueba", cargado para ver el diseño. Hay que reemplazarlo por las bios
reales o quitarlo. Está marcado con un aviso en `content/personas.js`.

Hoy `/staff` tiene 424 palabras contando esos textos. Sin ellos baja a
232, que para Google es una página flaca. **Con las bios reales el
problema se resuelve solo**; quitarlas sin reemplazo es la salida de
emergencia si el cliente demora.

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
| **Bios de los docentes** | Es el paso 5 del lanzamiento. Sin ellas hay que sacar los textos de prueba y `/staff` queda en 232 palabras. |
| **Foto propia de Omar** | Hoy su página usa el retrato del equipo. |
| **Días y horarios del Curso Profesional** | Sin ellos su página no muestra la tabla de cursada, y el formulario pide el horario a mano en vez de ofrecer un desplegable. |
| **Duración y modalidad de los tres workshops** | Sus fichas no muestran la línea de duración y el botón solo invita a consultar. |
| **Fechas de inicio de cada camada** | Es una de las dos preguntas frecuentes que no podemos responder. |
| **Que Omar revise las descripciones de los dos cursos** | La del Profesional dice "orientado a quienes buscan convertir la fotografía en su profesión" y **es incorrecta**: el curso no es solo para eso. |
| **Que Omar valide la agrupación de los temarios** | Los 50 temas son textuales; los cinco bloques de cada curso los armamos nosotros. |
| **El Instagram de Paula Olivieri** | Los otros cinco están. |
| **Fotos propias de la carrera** | Hoy su carrusel combina material de los dos niveles, que es lo más honesto sin fotos propias. |

### Las trece imágenes

Con carpeta y nombre exacto en
[`public/images/README.md`](public/images/README.md).

- **Obra de Omar Perera** — 6 fotos
- **Instituto** — estudio, aula, archivo: 3 fotos
- **Equipamiento** — lentes, luces, edición: 4 fotos

*El registro tiene dieciséis huecos, pero tres son respaldos de las
fichas de curso que hoy usan carrusel. No hace falta pedirlos.*

**Además de las fotos, para las seis obras de Omar hace falta una línea
de qué es cada una.** Hoy las seis comparten el mismo texto,
"Fotografía de autoría de Omar Perera". El 01/09 se nombraron una por una
las doce fotos de los cursos —Fotografía macro, Retrato en clave baja—
y estas tienen que quedar igual. Alcanza con el nombre corto de la
disciplina.

### Pedido antes, todavía sin respuesta

- **La trayectoria de Omar.** Sin ella su página no muestra esa sección,
  y los botones dicen "Conocé al director" en vez de "Conocé su
  trayectoria". El texto vuelve solo al cargarla.

### Sin pedir todavía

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

- **La camarita plana**, para el icono de la pestaña. El 31/08 se puso
  `Logo.png` recortado, así que hay icono y se ve bien; pero sigue siendo
  el render 3D, y la sombra y el resplandor a 32 píxeles se convierten en
  manchas grises. Con una versión plana mejora. La imagen para compartir
  por WhatsApp sí está resuelta.
- **Los logos en SVG**, para que se vean nítidos en cualquier pantalla.
- **Confirmar el celeste.** El documento de paleta dice `#47AEE9` pero
  los archivos usan otros tres valores. Hoy el sitio usa el del
  documento, así que el logo y los botones no coinciden del todo.

---

## 4. Decisiones de David

| Decisión | Qué implica |
| --- | --- |
| **El gris secundario no pasa contraste** | `--texto-suave` es `#7a848d` y sobre el fondo claro da **3,20:1**, cuando la norma pide 4,5. Lo usan **24 reglas en 16 archivos**. El primer valor del mismo tono que pasaría es `#636b72`, con 4,56:1 — pero eso es salirse de la paleta del cliente, que fue una instrucción explícita. |
| **El celeste sobre fondo claro tampoco pasa** | `#47aee9` sobre `#e8ecee` da **2,08:1**. Lo llevan los eyebrows y las etiquetas de dato (DURACIÓN, CURSADA, MODALIDAD), que son chicas y en mayúsculas, así que no entran en la excepción de texto grande. Sobre fondo oscuro no hay problema: ahí da 5,78:1. Mismo dilema que el gris: el color es el que pidió el cliente. Conviene decidirlo a conciencia y no por omisión. |
| **Sumar una pregunta sobre precios** | Ahora que sabemos que no se publican, conviene una que diga "consultá por WhatsApp y te pasamos los valores". Hoy no hay ninguna, y "cuánto sale" es la duda número uno: mejor responderla derivando que dejarla en silencio. |
| **Nombrar los partidos vecinos en los textos** | Ituzaingó, Haedo y Ramos Mejía ya están en los datos estructurados, pero Google le da más peso a lo que se lee en la página. Sería una frase honesta, no páginas por localidad. |
| **Duplicados en los Términos** | En "Curso inicial" y "Curso inicial avanzado" los puntos 6 y 7 son idénticos; en "Curso profesional", el 16 y el 17. Se muestran tal cual: no corregimos un texto legal por nuestra cuenta. |
| **Encabezado de los Términos** | Los tres dicen *"completá solo cuando vayas a ¡Realizar el pago!"*, pero la web no procesa pagos. |
| **Términos en `noindex`, política no** | Los Términos no se indexan y la Política de Privacidad sí. Si los Términos se van a poder leer desde el pie, conviene que Google los vea. Decidir junto con la revisión legal. |
| **Revisión legal** | La política de privacidad describe con exactitud lo que el sitio hace, pero hay datos sensibles de por medio. |
| **La especialidad de Omar, escrita de dos formas** | En `content/personas.js` figura como "Director de la escuela y fotógrafo profesional" en el objeto del director y como "Director y fotógrafo profesional" en la ficha del equipo. No rompe nada, pero es la misma persona descripta distinto. |

---

## 5. Deuda técnica

Nada de esto rompe el sitio hoy. Está anotado para que no se pierda.

| Qué | Estado |
| --- | --- |
| **Dos vulnerabilidades en PostCSS** | Entra como dependencia de Next 15.5.24. En la práctica no afectan: son sobre procesar CSS controlado por un atacante, y acá el único CSS que se procesa es el nuestro, en tiempo de compilación. Corregirlas exige subir a Next 16, que es cambio mayor. Se ve con `npm audit --omit=dev`. |
| **El límite por IP es en memoria** | En Vercel cada instancia serverless tiene la suya, así que el límite es por instancia y se reinicia en cada despliegue. Alcanza para el volumen de una escuela. Si llega spam en serio, se reemplaza por Upstash sin tocar a quien lo llama. Documentado en `lib/rate-limit.js`. |
| **`heroFoto` no tiene regla** | En `app/director/page.js` se usa `estilos.heroFoto` y esa clase no existe en el CSS: verificado, cero apariciones en `app/director/director.module.css`. Puede ser un envoltorio que nunca necesitó estilo, o —como pasó con `directorFoto` en la portada— otro pedazo del boceto que se perdió en la migración. Sin revisar. |
| **`script-src` lleva `'unsafe-inline'`** | Es la parte floja del CSP. Firmarlo con un nonce obliga a renderizar las páginas en cada visita en lugar de servirlas desde el CDN, y para 18 páginas fijas sin contenido de usuarios cuesta más de lo que cubre. Decisión tomada, no olvido. Explicación completa en `next.config.mjs` y en `seguridad.local.md`. |

---

## Anexo — Qué pedirle al diseñador

Copiar y pegar tal cual:

> Hola! Para la web nueva necesitaríamos tres cosas del logo:
>
> **1. Los archivos vectoriales.** Los `.svg` (o los `.ai` / `.eps` de
> origen) de las tres versiones: el logo horizontal con la camarita, el
> logotipo solo letras, y la camarita sola. Con el vectorial el logo se
> ve nítido en cualquier pantalla y pesa mucho menos que el PNG.
>
> **2. Una versión plana de la camarita.** La que tenemos es un render
> 3D: está inclinada, con sombra y un resplandor celeste. Se ve muy bien
> en grande, pero para el iconito de la pestaña del navegador (que mide
> unos 32 píxeles) la sombra y el brillo se convierten en manchas grises.
> Necesitaríamos la misma camarita pero de frente, plana, sin sombra ni
> resplandor.
>
> **3. Confirmar el celeste.** El documento de paleta dice `#47AEE9`,
> pero los archivos usan otros tres valores: el cuadrito de la guía de
> estilo es `#00B0EC`, el logo horizontal es `#2CBDEF` y el logo solo
> letras es `#2EABE2`. Necesitamos saber cuál es el correcto para que el
> logo y los botones del sitio coincidan.
>
> Bonus: el negro del "Logo Solo Letras" es `#1B1B1B`, un gris neutro, en
> vez del `#262B30` de la paleta. Si pueden re-exportarlo en paleta,
> mejor.
