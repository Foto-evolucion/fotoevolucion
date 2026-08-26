# Pendientes del cliente

Todo lo marcado como `PENDIENTE_CLIENTE` en el código está listado acá,
con el archivo exacto donde se reemplaza. Ningún dato inventado llega a
producción.

---

## 1. Assets de marca

Pedido al diseñador. Ver detalle en la sección "Qué pedirle al diseñador"
más abajo.

| Necesidad | Estado |
| --- | --- |
| Isotipo plano (sin 3D, sin sombra, sin resplandor) | Pedido |
| Logos en `.svg` | Pedido |
| Confirmación del celeste definitivo | Pedido |

**Los PNG originales del cliente están intactos en `/public`.** En
`/public/brand` hay copias byte a byte con nombre limpio, que son las que
usa el código. Ningún archivo fue editado.

---

## 2. Datos institucionales

Archivo: `content/site.js`

- `direccion.calle` — calle y altura
- `direccion.codigoPostal`
- `email` — email institucional
- `redes.instagram` / `redes.facebook` / `redes.youtube`
- `fichaGoogle` — URL de la ficha de Google Business
- `url` — dominio definitivo

**Confirmado y ya cargado:** año de fundación (1992, la trayectoria se
calcula sola) y horario de atención (lunes a jueves de 16:30 a 20:30,
según los Términos y Condiciones).

---

## 3. Variables de entorno

Copiar `.env.example` a `.env.local` y completar:

- `NEXT_PUBLIC_WHATSAPP` — número en formato internacional, solo dígitos
- `RESEND_API_KEY` — para el envío de formularios
- `CONTACTO_DESTINO` — casilla que recibe las consultas

Mientras `NEXT_PUBLIC_WHATSAPP` esté vacío, el botón flotante no se
renderiza y los CTA de WhatsApp caen a `/contacto`. Nada queda roto.

---

## 4. Contenido a validar

- **Staff** — los tres docentes de los bocetos (María González, Carlos
  Ruiz, Laura Méndez) son inventados. Faltan nombres, especialidad, bio y
  retrato reales.
- **Director** — confirmar textualmente las dos credenciales de Omar
  Perera (Universidad Nacional de Quilmes y Escuela de Artes Visuales del
  Ministerio de Cultura).
- **Reseñas** — transcribir las reales desde la ficha de Google.
- **"2000+ alumnos formados"** — estadística inventada, se saca salvo que
  el cliente confirme una cifra.
- **Workshops** — el brief confirma "Fotografía para emprendedores". Los
  otros dos del boceto (Fotografía móvil, Edición desde cero) están sin
  confirmar.
- **Duración del Curso Profesional** — el brief dice 9 meses, los TyC
  dicen 10 cuotas.

---

## 5. Fotografía

Las 40 imágenes de los bocetos eran generadas por IA en un bucket
temporal. Ninguna sirve. Ver el listado completo por página en el informe
de auditoría.

---

## 6. Términos y Condiciones

Los tres documentos están en `Terminos y condiciones/`. Antes de
publicarlos hay que resolver:

- **Duplicados de copiar y pegar.** En "Curso inicial" y "Curso inicial
  avanzado" los puntos 6 y 7 son idénticos. En "Curso profesional" los
  puntos 16 y 17 son idénticos.
- **Encabezado.** Los tres dicen "completá solo cuando vayas a ¡Realizar
  el pago!", pero la Etapa 1 no implementa pagos. En la web, aceptar los
  TyC es el paso previo al pago presencial.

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
