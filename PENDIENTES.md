# Estado del proyecto

Auditoría del código, no de memoria. Actualizado al 26/08/2026.

**Resumen:** las 12 rutas están construidas y el sitio compila y navega.
Lo que falta se divide en tres: código que tengo que escribir, datos que
tiene que pasar el cliente, y decisiones que hay que tomar.

---

## A. Falta escribir código

| Qué | Dónde va | Por qué falta |
| --- | --- | --- |
| **Carrusel de reseñas** | `components/people/ReviewCarousel.js` | El componente no existe. Sin reseñas reales no había qué mostrar, pero conviene tenerlo listo para que cargar los datos sea el único paso. |
| **Página `/inscripcion`** | `app/inscripcion/` | Bloqueada por una decisión: si los datos van a Supabase o por email. Ver sección C. |
| **Datos estructurados (JSON-LD)** | `lib/structured-data.js` | Es lo que le dice a Google que esto es una escuela con dirección y horarios. Importa para "escuela de fotografía en Castelar". Necesita la dirección real. |
| **Favicon e imagen de compartir** | `app/icon.png`, `app/opengraph-image.png` | Depende de que llegue la camarita plana del diseñador. Hoy el sitio no tiene iconito de pestaña. |
| **Disciplinas de `/cursos`** | `app/cursos/page.js` | Las cinco disciplinas dibujan un placeholder escrito a mano en vez de usar el registro de imágenes como el resto del sitio. Inconsistencia mía, la corrijo. |

---

## B. Falta contenido del cliente

### Imágenes — 3 de 30 cargadas

Cargadas: las tres del hero.
Faltan **27**. El detalle completo, con nombre de archivo, carpeta y
proporción exacta, está en [`public/images/README.md`](public/images/README.md).

| Grupo | Estado |
| --- | --- |
| Hero de la Home | 3 de 3 ✅ |
| Formaciones | 0 de 3 |
| Director | 0 de 3 |
| Instituto | 0 de 3 |
| Equipamiento | 0 de 4 |
| Mini galería Curso Inicial | 0 de 4 |
| Mini galería Curso Profesional | 0 de 4 |
| Galería de alumnos | 0 de 6 |

### Reseñas de Google

`content/reviews.js` está vacío, así que la sección **no se renderiza**.
Necesito, por cada reseña: nombre tal como figura en Google, texto
transcrito literal, puntuación y enlace a la reseña original. Más el link
a la ficha de Google Business y la puntuación media.

No se inventa ninguna: el testimonio de "Martín López" que traía el
boceto era ficticio y no se migró.

### Equipo docente

`content/personas.js` → `staff` está vacío. Mientras tanto `/staff`
presenta solo al director. Necesito nombre, especialidad, bio breve y
retrato de cada docente.

Los tres del boceto (María González, Carlos Ruiz, Laura Méndez) eran
inventados por la herramienta de prototipado.

### Trayectoria de Omar Perera

Los bocetos afirmaban que fue *"profesor titular en la Universidad
Nacional de Quilmes"* y *"docente en la Escuela de Artes Visuales del
Ministerio de Cultura de la Nación"*. Son credenciales verificables por
cualquiera, así que **no se publican hasta que él las confirme palabra por
palabra** (cargo exacto, institución y período).

### Datos institucionales

`content/site.js`

| Dato | Impacto de que falte |
| --- | --- |
| **Calle y altura** | El mapa apunta al centro de Castelar, no al local. Y sin dirección no hay datos estructurados ni SEO local. |
| Código postal | Ídem |
| Email institucional | El bloque de email no aparece en contacto ni en el footer |
| Instagram, Facebook, YouTube | El bloque de redes del footer no aparece |
| Ficha de Google Business | Sin enlace a las reseñas originales |
| Dominio definitivo | Los canonical y el sitemap apuntan a `fotoevolucion.com.ar` como supuesto |

### Contenido de cursos

| Falta | Dónde |
| --- | --- |
| Duración del Curso Profesional | El brief dice 9 meses, los TyC hablan de 10 cuotas |
| Temario del Curso Profesional | No había ninguno en los bocetos |
| Horarios reales de ambos cursos | Los tres del Curso Inicial son del boceto, a confirmar |
| Revisión del temario del Curso Inicial | Que lo valide Omar antes de publicar |
| Workshops que existen de verdad | Solo está confirmado "Fotografía para emprendedores" |

### Variables de entorno

Copiar `.env.example` a `.env.local` y completar:

- `NEXT_PUBLIC_WHATSAPP` — **sin esto el botón flotante no aparece** y los
  CTA caen a `/contacto`
- `RESEND_API_KEY` y `CONTACTO_DESTINO` — sin esto el formulario avisa que
  no pudo enviarse

---

## C. Decisiones pendientes

| Decisión | Qué bloquea |
| --- | --- |
| **Inscripción: Supabase o email** | La página `/inscripcion` entera. El formulario pide DNI y fecha de nacimiento: son datos personales, y mandarlos por email los deja dando vueltas en una casilla. Recomiendo Supabase con tabla única, inserción solo desde el servidor y RLS que niega toda lectura pública. |
| **Cuál es el celeste correcto** | El logo y los botones hoy no coinciden. El documento dice `#47AEE9`, el logo usa `#2CBDEF`, la guía de estilo `#00B0EC`. |
| **Gris a 4.6:1 en textos chicos** | `#7a848d` sobre `#e8ecee` da 2.9:1 y no pasa WCAG AA. Propongo `#68727B` solo en párrafos secundarios chicos. |
| **Duplicados en los TyC** | En "Curso inicial" y "Curso inicial avanzado" los puntos 6 y 7 son idénticos; en "Curso profesional" el 16 y el 17. No corrijo texto legal por mi cuenta. |
| **Encabezado de los TyC** | Los tres dicen *"completá solo cuando vayas a ¡Realizar el pago!"*, pero la web no procesa pagos. |
| **Newsletter** | Lo saqué del footer por estar fuera de alcance. Si lo quieren, hay que elegir proveedor. |

---

## D. Lo que ya está listo

- 12 rutas construidas, compilando y navegables
- Sistema de diseño completo en variables CSS
- Tipografía Archivo auto-hospedada (51 KB los cuatro estilos)
- Navbar, menú mobile, footer y botón flotante de WhatsApp
- Carrusel del hero con fundido, pausa e indicadores
- Formulario de contacto con validación cliente + servidor, trampa
  anti-spam y límite por IP
- Galería con lightbox nativo
- **Mapas de Google Maps reales** en `/contacto` e `/instituto`, con el
  aviso de acceso por escalera
- Tabla de horarios con los cuatro estados configurables a mano
- Los tres documentos de Términos y Condiciones, parseados de los `.txt`
- Sitemap, robots.txt, 404 y política de privacidad
- Metadata por página con canonical y Open Graph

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
