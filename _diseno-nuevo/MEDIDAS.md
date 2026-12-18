# Medidas reales de la maqueta

Valores medidos sobre la maqueta corriendo, no leídos del CSS: el CSS tiene
capas de correcciones encimadas y lo que vale es lo que termina aplicándose.

**Cómo se vuelven a sacar:** se le pega al final de una copia del HTML el
script `medir.js` (está en el scratchpad de la sesión), se abre con Chrome en
modo headless y `--dump-dom`, y se lee el `<pre id="medidas">` que deja en el
DOM. El procedimiento completo quedó en los scripts `medir.js` y
`leer-medidas.ps1`.

---

## Portada, ventana de 1500×900 (área útil 1484×805)

| Pieza | Medido |
|---|---|
| **Barra de navegación** | caja 1436×55,83 · padding 8px / 22px · radio 99px |
| Enlace del menú | 15,43px · peso 900 (el activo) · tracking 2,315px |
| Logo del encabezado | alto 31,16px |
| **Hero** | alto 623,28 · padding 201,82 arriba / 70 abajo |
| h1 | 49,57px · interlineado 60,47 · peso 900 · tracking 1,98 |
| p | 27,90px · interlineado 40,45 |
| Botón celeste | 442,22 × 37,08 · texto 18,55px |
| Botón contorno | 244,86 × 35,61 · texto 17,81px |
| Cifras (número) | 37,1px |
| Cifras (rótulo) | 37,1px ← el mismo tamaño que el número |
| Caja de cifras | left 105,07 · bottom 46,00 |
| **Sección de beneficios** | alto 3381 · margen superior **−186,08** |
| Rueda | 1216,88 × 432,88 · centrada |
| Etiqueta activa | 15,82px · left 265,27 · padding 10,34 / 20,69 |
| Ficha activa | 64,48 × 43,19 · radio 8,52 |
| Ficha en reposo | 53,53 × 40,16 |
| Panel | 791,02 × 374 · left 563,41 · top 27,88 · radio 186,91 a la izquierda |
| Aro | 219,03 × 219,03 · left 77,39 |
| Ícono grande | 119,25 × 92,47 · left 127,29 · **opacidad 0,85** |
| Texto del panel | left 543,45 · ancho 265,27 |
| Rótulo del panel | 20,32px |
| Título del panel | 40,52px · interlineado 48,63 |
| Párrafo del panel | 20,32px · interlineado 24,79 · ancho máximo 264,18 |
| Ancho del contenido | 1436px |
| Pie | padding superior 56px · texto 13px |

---

## Lo que está mal en lo que llevo hecho

Encontrado el 18/12/2026 comparando la maqueta contra el sitio a 1500px.

### La causa de fondo del tamaño

El diseño está dibujado sobre 1920 px y se muestra **al 86%**. Metí ese 86%
adentro de la unidad `--u`, pensando que con eso alcanzaba. **No alcanza:**
las tipografías del diseño se definen con `clamp(…vw…)`, y un `clamp` en `vw`
no pasa por `--u` ni por nada. Resultado: todo lo que es texto —navegación,
títulos, botones, panel— quedó un 16% más grande de lo que corresponde.

El 86% hay que aplicarlo también a la escala tipográfica, no solo a `--u`.

### Lista de arreglos pendientes

1. **Escala tipográfica al 86%.** Ver arriba. Contrastar cada token contra la
   tabla de medidas.
2. **El degradé de fondo.** La sección de beneficios va sobre
   `linear-gradient(180deg, #000, #262b30 60%)`. Hoy está sobre fondo plano.
3. **El fundido debajo del hero.** Falta el `::before` del hero:
   `top: calc(100% - 1px)`, alto `min(10vw, 190px)`,
   `linear-gradient(#000, #000d 25%, #0006 60%, #0000)`. Y el `::after` de
   adentro es `min(8vw, 150px)`, no lo que puse.
4. **Las cifras del hero.** `bottom: min(3.1vw, 60px)`, no el clamp que puse.
   Y el rótulo va del mismo tamaño que el número.
5. **El botón celeste late.** `pulseBtn 3s ease-in-out infinite`, con
   `scale(1.06)` al 14% y quieto el resto. Falta.
6. **Las fotos de fondo de la rueda** van solo en la mitad izquierda:
   `width: 56%` con `mask-image: linear-gradient(90deg, #000 50%, #0000)`, y
   el contenedor en negro. Hoy ocupan todo el ancho.
7. **La rueda mide 82%**, no 100%: `width: min(82%, 1574px)`, centrada, con
   `overflow: visible`, y el bloque pegajoso con `overflow: hidden`.
8. **El panel llega al borde de la pantalla:**
   `width: calc(53.7% + (100vw - 100%)/2 + 4px)`.
9. **El ícono grande del panel** va a `opacity: .85` y concéntrico con el aro:
   `left: 10.46cqw`, `9.8cqw × 7.6cqw`. Puse otra posición y otra opacidad.
10. **El aro es más oscuro** de lo que puse:
    `linear-gradient(135deg, #ffffff0d, #00000033)`, borde `#ffffff3d`.
11. **El texto del panel** va en `left: calc((100% + 24.4cqw)/2)`.
12. **Los íconos son los del diseño**, no los nuestros. Son cinco PNG que la
    maqueta usa como máscara (`background: currentColor` + `mask`), así que
    toman el color del lugar donde estén. Están en
    `_diseno-nuevo/extraido/img/`: `1e767bb2dd45` (estudio), `2982e042e0fc`
    (apuntes), `9a2834b82f19` (certificado), `6963f5a34ee0` (cámara),
    `1708d7f72765` (acompañamiento).
13. **El margen negativo de la sección.** `--bl` sube la sección para cerrar
    el hueco con el hero: `max(0px, calc((100vh - min(82vw,1574px) * .3557)/2))`,
    y la sección lleva `margin-top: calc(0px - var(--bl))`. Medido: −186,08 px
    a 1500×900. Falta.
