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

### El mismo archivo arma el desplegable de la inscripción

Lo que cargás acá se usa en dos lugares a la vez:

- La tabla de días y horarios de la página del curso.
- El desplegable **«Día y horario de cursada»** del formulario de
  inscripción, donde el alumno elige a cuál se anota.

Se escribe una vez y aparece en los dos. No hay otra lista que mantener.

En el desplegable cada opción se arma sola con el día y las horas, así:
`Martes de 09:00 a 12:00`. Si cambiás un horario acá, cambia ahí.

**Y el rojo hace una cosa más que no se ve:** poner
`estado: "sin-cupos"` saca ese turno del desplegable. Deja de aparecer
como opción.

Es a propósito, para que nadie se anote a una comisión llena. Pero
significa que el rojo no es solo un color: si querés mostrar que está
completo y aun así seguir recibiendo anotados, usá `"pocos-lugares"` con
un mensaje que lo aclare.

Lo mismo con `"oculto"`: desaparece de los dos lados.

**Si un curso no tiene ningún turno cargado**, el formulario no se
rompe: cambia el desplegable por un casillero donde el alumno escribe a
mano el día y horario que acordó con la escuela.

Es el caso del **Curso Profesional**, que no tiene turnos fijos y se
arregla por consulta. Está así a propósito.

### Agregar o sacar un turno

Para agregar, copiá un renglón entero y pegalo abajo, cambiando el día y
la hora. **Que no se te pierda la coma del final.**

Para sacarlo, borrá el renglón completo. O mejor: ponele
`estado: "oculto"`, así lo tenés guardado para cuando vuelva a abrir.

### Si alguna vez el Profesional tiene turnos fijos

Hoy va vacío a propósito, porque se arregla por consulta:

```js
  profesional: [],
```

Si algún día pasa a tener turnos, se cargan entre los corchetes igual
que los del Inicial:

```js
  profesional: [
    { dia: "Jueves", desde: "19:00", hasta: "22:00", estado: "disponible" },
  ],
```

En cuanto haya al menos uno, la tabla aparece sola en la página del
curso y el formulario pasa a mostrar el desplegable en vez del casillero
de texto.

## El temario

Hay dos cosas distintas y conviene no confundirlas.

### El PDF que se descarga

Es el folleto que baja quien toca «Descargar temario completo», en las
dos fichas de curso y en la Carrera. Es **uno solo para los tres**.

Está en la carpeta [public/descargas/](public/descargas/) y hoy se llama
`Temario-Carrera-Foto-Evolucion.pdf`.

Para cambiarlo por uno nuevo:

1. Entrá a esa carpeta.
2. Arriba a la derecha, **Add file** y después **Upload files**.
3. Arrastrá el PDF nuevo. **Que se llame exactamente igual que el
   viejo**, letra por letra. Si se llama igual, reemplaza al anterior y
   no hay que tocar nada más.
4. Bajá y **Commit changes**.

Si el archivo nuevo tiene otro nombre, hay que decírselo al sitio: abrí
[content/temarios.js](content/temarios.js), andá al final y cambiá el
nombre que aparece en `ruta`.

### La lista corta que se ve en la página

Arriba del botón de descarga hay cinco renglones con los grandes temas.
Eso no sale del PDF: es texto aparte.

Archivo: **[content/courses.js](content/courses.js)**

Buscá `temarioBreve`. Hay dos, uno por curso:

```js
    temarioBreve: [
      "Técnica fotográfica",
      "Iluminación",
      "Composición y lenguaje visual",
      "Géneros fotográficos",
      "Edición y portfolio",
    ],
```

Cambiá los textos entre comillas, o agregá y sacá renglones. Cada uno
lleva su coma al final.

**Lo importante:** si cambiás el PDF, revisá que estos cinco sigan
diciendo lo mismo. Son los dos únicos lugares donde el temario aparece,
y si no coinciden, la página promete una cosa y el folleto trae otra.

### El temario completo, tema por tema

Los treinta y seis temas con su descripción están en
[content/temarios.js](content/temarios.js). Hoy el sitio no los muestra
—el detalle vive en el PDF— pero están cargados y se usan para armar las
páginas. Si hay que cambiarlos, mejor pedirlo: es largo y hay que
mantener la estructura.

## Los Términos y Condiciones

Son tres documentos, uno por curso. El alumno los acepta durante la
inscripción, y además cada uno tiene su propia página:

| Documento | Enlace |
| --- | --- |
| Curso Inicial | `fotoevolucion.com.ar/terminos/curso-inicial` |
| Curso Inicial Avanzado | `fotoevolucion.com.ar/terminos/curso-inicial-avanzado` |
| Curso Profesional | `fotoevolucion.com.ar/terminos/curso-profesional` |

Esos enlaces se pueden mandar por WhatsApp. **Cada uno abre una página
con un solo documento**, el del curso que corresponde, y desde ahí no se
puede pasar a los otros dos: quien recibe el suyo no ve las condiciones
de los demás.

### Cómo se cambian

Son archivos de texto común, sin nada de código. Son los más fáciles de
editar de todo el proyecto.

Están en la carpeta [content/terminos/](content/terminos/):

- `curso-inicial.txt`
- `curso-inicial-avanzado.txt`
- `curso-profesional.txt`

Abrí el que corresponda, tocá el lápiz y escribí. Dentro del texto no
hacen falta comillas ni comas: es texto y nada más.

### Cómo está armado el archivo

Así es el del Curso Inicial, que arranca directo con los puntos:

```
1) El Curso Inicial consta de Bases Fotográficas y...

2) La inscripción es anual. No se devolverá importe...
```

Cada punto lleva su número y un paréntesis: `1)`, `2)`, `3)`. El título
«Términos y Condiciones» lo pone la página sola, no va en el archivo.

**Si querés una línea destacada arriba de todo**, escribila como primer
renglón, sin número. Sale en celeste, debajo del título. Es lo que hace
el de Curso Inicial Avanzado:

```
Aplica a quienes ingresan al Curso Inicial con el ciclo ya comenzado.

1) El Curso Inicial consta de Bases Fotográficas y...
```

Esa línea es opcional. Si no la ponés, la página arranca directo con el
punto 1.

**Todo lo que escribas en el archivo se ve en la página.** No hay nada
escondido ni ningún texto que salga de otro lado. Si agregás un párrafo
y te olvidás de numerarlo, igual aparece: va a quedar sin el círculo
celeste del número, y así te das cuenta.

### Para cambiar, agregar o sacar un punto

**Cambiar:** editá el texto y listo.

**Agregar:** escribilo al final con el número que sigue, dejando un
renglón en blanco antes:

```
15) El texto del punto nuevo.
```

**Sacar:** borrá el punto entero. Si borrás el 7, conviene renumerar los
de abajo para que no quede un salto, aunque el sitio los muestra igual.

Lo único obligatorio es **el número y el paréntesis al principio**. Es
lo que el sitio usa para reconocer dónde empieza cada punto: si falta,
ese texto no aparece.

### Una cosa que conviene revisar

**Hay puntos repetidos**, y vienen del texto original. En «Curso
inicial» y en «Curso inicial avanzado», el 6 y el 7 dicen lo mismo. En
«Curso profesional», el 16 y el 17.

Se muestran tal cual porque un texto legal no se corrige por cuenta
ajena. Si sobran, borralos y renumerá los de abajo.

### El final de la página no se edita

Después del último punto, la página agrega sola tres cosas: la casilla
para declarar que acepta, el aviso de que es obligatoria, y el botón que
lleva al formulario de inscripción del curso que corresponda.

Eso no está en el archivo y no hace falta escribirlo: es lo que en la
versión en papel eran los renglones «ME NOTIFICO ESTAR DE ACUERDO...»,
«*Este campo es obligatorio» y «Aceptar». Acá se tilda y se sigue.

El botón no se puede tocar hasta que la casilla esté tildada.

Por eso esos renglones se sacaron de los `.txt`, junto con el título
repetido y el «Leé con atención y completá solo cuando vayas a ¡Realizar
el pago!», que no corresponde porque el sitio no cobra: el pago es
presencial en la escuela.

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
