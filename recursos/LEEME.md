# Recursos gráficos de la diseñadora

Los PNG originales, tal como los entregó. **No los sirve el sitio**: lo
que llega al navegador está en `public/`, optimizado. Esta carpeta es la
fuente, para cuando haga falta reexportar algo o buscar una variante.

Revisado el 19/12/2026 contra lo que el sitio usa hoy. Está todo cubierto.

## Dónde terminó cada cosa

| Carpeta | Dónde se usa | Estado |
| --- | --- | --- |
| **01 Logos** · logo completo | La barra de navegación | `public/brand/logo-horizontal-claro.png` — **idéntico píxel a píxel**, solo más liviano |
| **01 Logos** · logo solo texto | El pie | `public/brand/logo-letras-claras.png` — **idéntico píxel a píxel** |
| **01 Logos** · isotipo | El ícono de la pestaña | `app/icon.png`, que es el mismo dibujo a 512 px. El de acá mide 259×240, así que no lo mejora |
| **02 Personaje y globo** | El cierre de la portada y de `/cursos` | `components/sections/CierrePortada.js`, con las tres capas en `public/images/mascota/`. El ojo sigue al cursor |
| **03 Íconos del sitio** | Todo el sitio | Los mismos dibujos, pero en SVG dentro del código —`components/ui/Iconos.js`—, que es como los pone la maqueta: escalan sin pixelarse y no son un pedido más al servidor |
| **04 Íconos de la rueda** | La rueda de beneficios de la portada y las chapas de las fichas de curso | `public/images/iconos/`. **Silueta idéntica**, verificada. Va un solo archivo por ícono: el color lo pone el CSS con una máscara, así que los cuatro tonos salen del mismo PNG |
| **05 Diseños de la rueda** | — | Son muestras de cómo tiene que verse la rueda armada, no material para usar |

## Lo que falta y no está acá

La **camarita plana** para el ícono de la pestaña. El que hay hoy es el
render con sombra y resplandor, y a 32 píxeles eso se convierte en
manchas grises. Está pedido a la diseñadora; ver `PENDIENTES.md`.
