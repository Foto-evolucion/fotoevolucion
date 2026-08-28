# Estado del proyecto

Auditoría del código, no de memoria. Actualizado al 28/08/2026.

**Vista previa:** https://fotoevolucion.vercel.app

El sitio está publicado, navegable y con contenido real. No se indexa en
Google: la vista previa está bloqueada a propósito hasta el lanzamiento.

---

## 1. Lo que bloquea el lanzamiento

Tres cosas, por orden de urgencia.

### La cuenta de Resend

Es lo único que falta para que los formularios funcionen. El mail
institucional ya está cargado: `foto-escuela@hotmail.com`, que recibe
tanto las consultas como las inscripciones.

Gratis hasta 3.000 envíos por mes. **Hace falta verificar un dominio
propio** para poder enviar desde una dirección de la escuela: Resend no
deja usar una casilla de Hotmail como remitente, porque nadie puede
demostrar que es dueño de ella. Sin dominio verificado solo se puede
enviar desde su dirección de prueba y a una única casilla, que sirve para
probar pero no para producción.

O sea que esto queda atado al dominio definitivo.

### El dominio definitivo

Hoy todo apunta a `fotoevolucion.com.ar` como supuesto. Al lanzar hay que
cargar `NEXT_PUBLIC_SITIO` con el dominio real y poner
`NEXT_PUBLIC_INDEXAR=true`, que es lo que habilita la entrada a Google.

---

## 2. Falta contenido del cliente

**Ya pedido** (27/08): fotos de la carrera · trayectoria
de Omar · las 9 imágenes · temario y horarios del Profesional · qué es
"especialización". *(Las imágenes de workshops ya llegaron.)*

**Sin pedir todavía:** lo que diferencia a la Carrera · los cuatro datos de
las preguntas frecuentes · el Instagram de Paula · las bios de los docentes
· el dominio definitivo.


### Imágenes — 35 de 44

El detalle completo, con carpeta y nombre de archivo, está en
[`public/images/README.md`](public/images/README.md).

| Grupo | Estado |
| --- | --- |
| Hero de la Home | 3 de 3 ✅ |
| Retratos del equipo | 6 de 6 ✅ |
| Trabajos del Curso Inicial | 6 de 6 ✅ |
| Trabajos del Curso Profesional | 6 de 6 ✅ |
| Galería de alumnos | 13 de 13 ✅ |
| Retrato del director | 1 de 1 ✅ *(provisorio: usa el del equipo)* |
| **Obra de Omar Perera** | **0 de 2** |
| **Instituto** — estudio, aula, archivo | **0 de 3** |
| **Equipamiento** — lentes, luces, edición | **0 de 4** |

### Curso Profesional

- **Temario.** Su página no muestra la sección "¿Qué vas a aprender?"
  porque no hay contenido. El del Curso Inicial sí está, pero conviene que
  Omar lo revise antes de publicar.
- **Días y horarios.** Sin ellos, esa página no muestra la tabla de
  cursada y el formulario de inscripción pide el horario a mano en vez de
  ofrecer un desplegable.

### Trayectoria de Omar Perera

Los bocetos afirmaban que fue *"profesor titular en la Universidad
Nacional de Quilmes"* y *"docente en la Escuela de Artes Visuales del
Ministerio de Cultura de la Nación"*. Son credenciales verificables por
cualquiera, así que **no se publican hasta que él las confirme palabra por
palabra** (cargo exacto, institución y período).

Mientras tanto los botones que llevan a su página dicen "Conocé al
director" en lugar de "Conocé su trayectoria", para no prometer una
sección que todavía no existe. El texto vuelve solo cuando se cargue.

**Pedido y en camino:** Omar quedó en pasar su trayectoria completa. Con
solo cargarla en `content/personas.js`, la sección aparece en su página y
los botones vuelven a decir "Conocé su trayectoria" sin tocar nada más.

### Cuatro preguntas frecuentes sin responder

Son de las dudas más habituales antes de inscribirse, y hoy no están en
la página porque falta el dato. Anotadas en `content/faq.js`.

| Pregunta | Qué hace falta |
| --- | --- |
| ¿Cuánto sale? | Definir si se publican precios o se derivan a WhatsApp. Publicarlos capta más búsqueda pero obliga a mantenerlos al día. |
| ¿Cuándo empiezan las clases? | Fecha de inicio de cada camada. |
| ¿Qué días se cursa el Profesional? | Mismo dato que falta para su tabla de horarios. |
| ¿Puedo entrar con el ciclo empezado? | El Curso Inicial Avanzado existe justamente para eso, pero no está explicado en ninguna página pública. Es una ventaja real que hoy nadie ve. |

### Workshops — resuelto a medias

**Los tres talleres ya están publicados con foto y descripción propia:**
Fotografía móvil, Edición fotográfica profesional desde cero y
Fotografía para emprendedores. Eran justamente los tres del boceto.

**Sigue faltando de cada uno:** duración, modalidad y fechas. Sin eso la
tarjeta no muestra la línea de duración y el botón solo invita a
consultar por WhatsApp.

### "Especialización" — qué es

En el drive de la marca hay una carpeta con ese nombre y no está claro a
qué se refiere. Puede ser un nivel más de la carrera, una serie de
talleres, o áreas dentro del Curso Profesional.

Importa definirlo: si es oferta formativa que el sitio hoy no muestra,
habría que darle su lugar. Es el mismo caso del Curso Inicial Avanzado,
que existe y no figura en ninguna página pública.

### Qué diferencia a la Carrera

Hoy se presenta como un tercer producto al lado de los dos que la
componen, y puesta así la comparación siempre la pierde: quien entra
piensa "hago el Inicial y después el Profesional, y listo".

Hace falta averiguar si existe algo concreto que solo aplique al recorrido
completo:

- ¿Hay **descuento** por anotarse a los dos años juntos?
- ¿Hay **prioridad de cupo** para el segundo año?
- ¿Sigue **el mismo grupo** de un nivel al otro?
- ¿Hay **acompañamiento de portafolio** a lo largo de los dos años?

Si existe alguna, ahí está el argumento y la página se arma sola. Si no
existe ninguna, la Carrera no es un producto sino una forma de contar el
recorrido, y convendría que sea una sección dentro de `/cursos` en lugar de
una página propia.

En cualquier caso, la página debería cambiar el eje: pasar de "qué cursás"
a "en qué te convertís". El Diploma de Fotógrafo/a Profesional es lo único
que ninguno de los dos cursos da por separado, y hoy aparece perdido en una
tarjeta de beneficios.

### Fotos propias para la carrera

Su carrusel combina hoy material de los dos niveles, que es lo más honesto
sin fotos propias. Si en el drive hay imágenes que representen la carrera
completa, se crea `public/images/cursos/carrera/` y se reemplaza en un
solo lugar.

### Otros

- **Bio breve de cada docente**, opcional. Hoy solo figura su rol.
- **El Instagram de Paula Olivieri.** Los otros cinco ya están y aparecen
  junto a su nombre en /staff.

*Resueltos: no usan YouTube. La razón social y el CUIT no hacen falta: para
un sitio informativo que no vende online alcanza con identificar al
responsable por nombre y domicilio, que ya está.*

---

## 3. Falta del diseñador

Ver el pedido redactado al final de este documento.

- **La camarita plana**, para el iconito de la pestaña. Hoy el sitio no
  tiene: la que hay es un render 3D con sombra que a 32 píxeles se
  ensucia. La imagen de compartir por WhatsApp sí está resuelta, usando el
  logo tal cual.
- **Los logos en SVG**, para que se vean nítidos en cualquier pantalla.
- **Confirmar el celeste.** El documento de paleta dice `#47AEE9`, pero los
  archivos usan otros tres valores. Hoy el sitio usa el del documento, así
  que el logo y los botones no coinciden del todo.

---

## 4. Decisiones pendientes

| Decisión | Qué implica |
| --- | --- |
| **Duplicados en los Términos** | En "Curso inicial" y "Curso inicial avanzado" los puntos 6 y 7 son idénticos; en "Curso profesional", el 16 y el 17. Se muestran tal cual: no corregimos un texto legal por nuestra cuenta. |
| **Encabezado de los Términos** | Los tres dicen *"completá solo cuando vayas a ¡Realizar el pago!"*, pero la web no procesa pagos. Ahí la aceptación es el paso previo al pago presencial. |
| **Gris a 4.6:1** | `#7a848d` sobre `#e8ecee` da 2.9:1 y no pasa WCAG AA en textos chicos. Propongo `#68727B` solo en párrafos secundarios. |
| **Revisión legal** | La política de privacidad describe con exactitud lo que el sitio hace, pero hay datos sensibles de por medio y conviene que la vea un asesor. |

---

## 5. Lo que ya está resuelto

**Estructura y diseño**
- 17 rutas, compilando y navegables
- Sistema de diseño completo en variables CSS, con la identidad definitiva
- Tipografía Archivo auto-hospedada: 51 KB los cuatro estilos
- Navbar con menú mobile, footer unificado y botón flotante de WhatsApp

**Contenido real cargado**
- Dirección exacta, con el mapa apuntando a la puerta del local
- Horario de atención, tomado de los Términos y Condiciones
- Los seis integrantes del equipo, agrupados por área
- Seis reseñas de Google textuales, con logo, fecha y enlace a la ficha
- Calificación 4,9 sobre 153 opiniones, enlazada y verificable
- Curso Inicial completo: temario, horarios, duración y certificación
- Trayectoria: 35 años, calculados desde 1991 y actualizados solos
- Instagram y Facebook

**Funcionalidad**
- Carrusel en el hero y en cada tarjeta de formación, con trabajos reales
- Galería con vista ampliada, navegación por teclado y precarga
- Formulario de contacto con validación en cliente y servidor, trampa
  anti-spam y límite por IP
- Flujo de inscripción completo, con enlace propio por curso
- Google Maps real, con el aviso de acceso por escalera

**SEO y técnica**
- Datos estructurados con dirección, coordenadas, horarios y calificación
- Diez preguntas frecuentes con página propia y marcado FAQPage, más un
  resumen en /cursos
- Metadata por página, sitemap de 12 URLs, robots y política de privacidad
- Imagen de compartir para WhatsApp
- Indexación apagada hasta el lanzamiento, con doble protección

---

## Qué pedirle al diseñador

Copiar y pegar tal cual:

> Hola! Para la web nueva necesitaríamos tres cosas del logo:
>
> **1. Los archivos vectoriales.** Los `.svg` (o los `.ai` / `.eps` de
> origen) de las tres versiones: el logo horizontal con la camarita, el
> logotipo solo letras, y la camarita sola. Con el vectorial el logo se ve
> nítido en cualquier pantalla y pesa mucho menos que el PNG.
>
> **2. Una versión plana de la camarita.** La que tenemos es un render 3D:
> está inclinada, con sombra y un resplandor celeste. Se ve muy bien en
> grande, pero para el iconito de la pestaña del navegador (que mide unos
> 32 píxeles) la sombra y el brillo se convierten en manchas grises.
> Necesitaríamos la misma camarita pero de frente, plana, sin sombra ni
> resplandor.
>
> **3. Confirmar el celeste.** El documento de paleta dice `#47AEE9`, pero
> los archivos usan otros tres valores: el cuadrito de la guía de estilo es
> `#00B0EC`, el logo horizontal es `#2CBDEF` y el logo solo letras es
> `#2EABE2`. Necesitamos saber cuál es el correcto para que el logo y los
> botones del sitio coincidan.
>
> Bonus: el negro del "Logo Solo Letras" es `#1B1B1B`, un gris neutro, en
> vez del `#262B30` de la paleta. Si pueden re-exportarlo en paleta, mejor.
