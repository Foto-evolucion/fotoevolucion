# Sitio de Foto Evolución

Acá vive el código de fotoevolucion.com.ar. Esta guía es para cambiar
las cosas que cambian seguido, sin saber programar y sin instalar nada.

Todo se hace desde esta misma página de GitHub, con el navegador.

## Cómo se cambia algo, en general

Es siempre el mismo procedimiento. Cambia nada más qué archivo abrís.

1. Hacé clic en el archivo que dice cada sección de abajo.
2. Arriba a la derecha del texto hay un **lápiz**. Hacé clic ahí.
3. Cambiá lo que tengas que cambiar.
4. Bajá hasta el final y hacé clic en el botón verde **Commit changes**.
   Te va a pedir un título: escribí cualquier cosa que te sirva para
   acordarte, por ejemplo «Cambio el descuento a 40%».
5. Listo. El sitio se actualiza solo en un par de minutos. Refrescá la
   página con Ctrl+F5 si todavía la ves vieja.

**Si algo sale mal, se puede volver atrás.** Nada de lo que hagas acá es
definitivo: queda guardado el antes y el después de cada cambio. Avisá y
se revierte en un minuto.

## El descuento de la promoción

Es el porcentaje que aparece en el botón celeste de la portada y en la
chapa sobre la foto del Curso Inicial.

Archivo: **[content/site.js](content/site.js)**

Buscá esta línea:

```js
export const DESCUENTO = 56;
```

Cambiá el número. Nada más el número, sin el signo `%`. Si ponés `40`,
los dos lugares del sitio pasan a decir 40% solos.

**Para sacar la promoción del todo**, cuando se termine, abrí el mismo
archivo y buscá:

```js
  promocion: {
    etiqueta: `Aprovechá ${DESCUENTO}% off en la inscripción`,
```

Dejá la etiqueta vacía, así:

```js
    etiqueta: "",
```

El botón celeste desaparece de la portada. Para que tampoco aparezca la
chapa sobre la foto del curso, en **`content/courses.js`** buscá la línea
que arranca con `promo:` y dejala igual de vacía: `promo: "",`

## La duración de los cursos

Archivo: **[content/courses.js](content/courses.js)**

Hay tres, en distintas partes del archivo:

```js
    duracion: "9 meses",     ← Curso Inicial
    duracion: "10 meses",    ← Curso Profesional
  duracion: "2 años",        ← la Carrera
```

Cambiá el texto que está entre comillas. Podés escribir lo que quieras:
`"6 meses"`, `"un año"`, `"10 clases"`.

Cada una se cambia en un solo lugar y se actualiza en todos lados: la
página del curso, el listado, la página de la Carrera y la respuesta de
Preguntas Frecuentes que dice cuánto dura cada uno.

## Los cupos y los horarios

Es lo mismo: días, horarios y disponibilidad están juntos.

Archivo: **[content/horarios.js](content/horarios.js)**

Cada turno es un renglón que se ve así:

```js
    { dia: "Martes", desde: "09:00", hasta: "12:00", estado: "disponible" },
```

### El color y el texto se cambian por separado

Al lado de cada turno hay un **punto de color** y un **texto**. Son dos
cosas distintas y se manejan con dos palabras distintas:

- **`estado`** manda el color.
- **`mensaje`** manda el texto. Si no lo ponés, el texto sale solo según
  el color.

### El color

Cambiá lo que dice `estado`. Hay cuatro opciones:

| Lo que escribís | Color del punto | Texto que sale solo |
| --- | --- | --- |
| `"disponible"` | 🟢 verde | Cupos disponibles |
| `"pocos-lugares"` | 🟡 amarillo | Últimos cupos |
| `"sin-cupos"` | 🔴 rojo | Cupos completos |
| `"oculto"` | — | No aparece el turno |

Van siempre entre comillas y escritos tal cual, con el guion incluido.

**Para que algo salga en amarillo**, que es lo que corresponde cuando
quedan pocos lugares, el estado va así:

```js
    { dia: "Martes", desde: "09:00", hasta: "12:00", estado: "pocos-lugares" },
```

### El texto

Si querés que diga otra cosa, agregá `mensaje` al final del renglón:

```js
    { dia: "Martes", desde: "09:00", hasta: "12:00",
      estado: "pocos-lugares", mensaje: "Quedan 8 cupos" },
```

Eso sale **en amarillo** y diciendo «Quedan 8 cupos». El color lo puso
`estado` y el texto lo puso `mensaje`.

Podés combinar los dos como quieras. Por ejemplo, rojo con un texto
propio:

```js
    { dia: "Miércoles", desde: "19:00", hasta: "22:00",
      estado: "sin-cupos", mensaje: "Cerramos la inscripción" },
```

Lo único que conviene es que el color y el texto digan lo mismo. Verde
diciendo «Cupos completos» confunde.

### Una cosa que hace el rojo y no se ve

Poner `estado: "sin-cupos"` además **saca ese turno del formulario de
inscripción**: deja de aparecer en el desplegable donde el alumno elige
día y horario.

Es a propósito, para que nadie se anote a una comisión llena. Pero
significa que el rojo no es solo un color: si querés mostrar que está
completo y aun así seguir recibiendo anotados, usá `"pocos-lugares"` con
un mensaje que lo aclare.

### Agregar o sacar un turno

Para agregar, copiá un renglón entero y pegalo abajo, cambiando el día y
la hora. **Que no se te pierda la coma del final.**

Para sacarlo, borrá el renglón completo. O mejor: ponele
`estado: "oculto"`, así lo tenés guardado para cuando vuelva a abrir.

### Los horarios del Curso Profesional

Hoy están vacíos, y por eso la página del Curso Profesional no muestra
la tabla de horarios. Buscá:

```js
  profesional: [],
```

Para cargarlos, poné los renglones entre los corchetes, igual que los
del Inicial:

```js
  profesional: [
    { dia: "Jueves", desde: "19:00", hasta: "22:00", estado: "disponible" },
  ],
```

En cuanto haya al menos uno, la tabla aparece sola en la página.

## Tres reglas para no romper nada

**Las comillas van siempre.** Si borrás una comilla sin querer, el sitio
no se actualiza. Se arregla poniéndola de nuevo.

**Las comas del final de cada renglón también.** Es lo que más se
olvida.

**Si al guardar el sitio no cambia en diez minutos**, algo no le gustó.
Avisá, se mira y se arregla. Mientras tanto el sitio sigue mostrando la
versión anterior, así que nunca queda caído.

## Lo demás

Los textos de las páginas, las fotos, los temarios y los datos de
contacto también se cambian, pero conviene pedirlo: son archivos más
largos y algunos tocan varias páginas a la vez.
