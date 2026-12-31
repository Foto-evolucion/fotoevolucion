"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { useVisor } from "@/components/media/Visor";
import estilos from "./AprenderHaciendo.module.css";

/**
 * Los trabajos de los alumnos, en abanico.
 *
 * El del medio se ve grande y los demás se van achicando y corriendo
 * hacia los costados; el que queda más allá del tercer lugar sale de
 * cuadro. En un teléfono el abanico no entra y se ve una sola foto,
 * que se cruza con la siguiente en un fundido.
 *
 * Se mueve con las flechas, deslizando el dedo, o tocando cualquiera de
 * los costados, que trae esa foto al centro. Tocando la del medio se abre
 * ampliada, en el original sin recortar: en el abanico va recortada a
 * 4:5 para que entre en el cuadro del diseño, y así se puede ver
 * entera. El diseño no trae esta parte —ahí el clic en la del medio no
 * hace nada—, la pidió la escuela.
 *
 * Las medidas no se pueden escribir en CSS porque dependen de cuántos
 * pasos hay entre cada foto y la del medio, y eso cambia a cada
 * movimiento. Lo que sí es de CSS es el viaje: acá solo se dice dónde
 * tiene que quedar cada una.
 */

/* Ancho, alto y distancia al centro de cada lugar, en las medidas del
   diseño. El cuarto lugar en adelante no se ve: queda a un costado,
   esperando el turno. */
const LUGARES = [
  { w: 298, h: 374, x: 0 },
  { w: 210, h: 263, x: 271 },
  { w: 162, h: 203, x: 473 },
];
const AFUERA = { w: 162, h: 203, x: 520 };

/* La proporción de la foto, que es la misma en todos los lugares. */
const PROPORCION = LUGARES[0].h / LUGARES[0].w;

/*
  En el teléfono no hay abanico: hay una sola foto, y las otras se
  cruzan con ella al cambiar.

  Se probaron los dos abanicos que entran en 390 px y los dos tienen el
  mismo problema. Con cinco, los de los costados quedan en 47 px:
  ilegibles. Con tres, las vecinas asoman cortadas contra el borde de
  la pantalla, y meterlas enteras obliga a bajar la del medio a 145 px.
  Lo pidió la escuela después de verlo: una sola, y las demás aparecen
  al apretar la flecha.

  Un solo lugar en la tabla, entonces, y el de afuera en el mismo
  punto: las que esperan turno están apiladas debajo de la que se ve,
  del mismo tamaño y en la misma posición, con opacidad cero. Así el
  cambio es un fundido y no un viaje, sin que haya que tocar nada más.

  El ancho es fracción del escenario, no píxeles del lienzo: acá lo que
  manda es la pantalla. Y es 0,75 y no todo lo que entra porque las
  flechas van a los costados, por fuera de la foto: en un escenario de
  366 son dos círculos de 36 que dejan 274 px en el medio, y los diez
  de aire que hay de cada lado son los que separan una cosa de la otra.
  Con 0,82 la foto medía 302 y las flechas quedaban encajadas entre el
  borde de la pantalla y la foto, tocando las dos.
*/
const LUGARES_ANGOSTO = [{ w: 0.75, x: 0 }];
const AFUERA_ANGOSTO = { w: 0.75, x: 0 };

/*
  Y esa fracción se mide contra esto, no contra el ancho a secas.

  Sin tope la foto crecía con la pantalla hasta cualquier tamaño: a
  960 px —el último antes de que entre el abanico de cinco— salía en
  564×707. Un píxel más y pasaba a medir 228: el salto era de más del
  doble.

  El número es el ancho del escenario en una pantalla de 390, que es
  para la que está pensada esta vista. Por debajo encoge con la
  pantalla; por encima se queda quieta y se centra.
*/
const ANGOSTO_TOPE = 366;

/* Todo está pensado para un escenario de 1250 de ancho. Más angosto,
   encoge; más ancho, no crece: las fotos se verían infladas. */
const LIENZO = 1250;
const ALTO_BASE = 374;

export default function AprenderHaciendo({
  titulo,
  bajada,
  fotos,
  /* En /carrera la sección va sobre la franja gris en vez del negro:
     cambian el fondo, el color del texto y el de las flechas. */
  claro = false,
}) {
  const { abrir, visor } = useVisor(fotos.map((foto) => foto.clave));
  const [centro, setCentro] = useState(0);
  const [escala, setEscala] = useState(1);
  const [caja, setCaja] = useState(LIENZO);
  const escenario = useRef(null);
  const total = fotos.length;

  /* En un teléfono el abanico no entra y va la vista de una sola foto
     de `LUGARES_ANGOSTO`, que se cruzan con un fundido. */
  const [angosto, setAngosto] = useState(false);
  useEffect(() => {
    const consulta = window.matchMedia("(max-width: 60rem)");
    const mirar = () => setAngosto(consulta.matches);
    mirar();
    consulta.addEventListener("change", mirar);
    return () => consulta.removeEventListener("change", mirar);
  }, []);

  /* Cuánto hay que encoger para entrar en el ancho disponible. */
  const medir = useCallback(() => {
    const ancho = escenario.current?.clientWidth ?? LIENZO;
    setCaja(ancho);
    setEscala(Math.min(1, ancho / LIENZO));
  }, []);

  useLayoutEffect(() => {
    medir();
    addEventListener("resize", medir);
    return () => removeEventListener("resize", medir);
  }, [medir]);

  const mover = useCallback(
    (paso) => setCentro((c) => (((c + paso) % total) + total) % total),
    [total],
  );

  /* Las flechas del teclado mueven el abanico cuando está enfocado. */
  function alApretar(evento) {
    if (evento.key === "ArrowRight") {
      evento.preventDefault();
      mover(1);
    } else if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      mover(-1);
    }
  }

  /*
    Deslizar con el dedo, que en un teléfono es lo que se intenta antes
    que las flechas.

    Se mide de punta a punta al levantar el dedo, en vez de seguirlo en
    vivo: el abanico ya viaja solo con una transición del CSS, y
    moverlo a mano pelearía con ella. Es el mismo gesto que la lupa de
    la galería, con los mismos descartes, así que se comporta igual en
    todo el sitio.
  */
  const dedo = useRef(null);
  const arrastro = useRef(false);

  function alApoyar(evento) {
    arrastro.current = false;
    if (evento.touches.length !== 1) {
      dedo.current = null;
      return;
    }
    const toque = evento.touches[0];
    dedo.current = { x: toque.clientX, y: toque.clientY };
  }

  function alLevantar(evento) {
    const inicio = dedo.current;
    dedo.current = null;
    if (!inicio || evento.changedTouches.length !== 1) return;

    const toque = evento.changedTouches[0];
    const recorrido = toque.clientX - inicio.x;
    const desvio = Math.abs(toque.clientY - inicio.y);

    /* Un toque corto es un toque, no un gesto. */
    if (Math.abs(recorrido) < 45) return;
    /* Más vertical que horizontal: está bajando por la página. */
    if (Math.abs(recorrido) < desvio * 1.5) return;

    /* Para que el toque que cierra el gesto no abra además la foto. */
    arrastro.current = true;
    mover(recorrido < 0 ? 1 : -1);
  }

  /* Con qué se miden los lugares: en el teléfono, el ancho disponible
     hasta el tope; en escritorio, la escala del lienzo. */
  const unidad = angosto ? Math.min(caja, ANGOSTO_TOPE) : escala;

  /* El alto del escenario: en el teléfono lo da la foto del medio; en
     escritorio, el lienzo del diseño. */
  const alto = angosto
    ? unidad * LUGARES_ANGOSTO[0].w * PROPORCION
    : ALTO_BASE * escala;

  return (
    <section
      className={`${estilos.seccion} ${claro ? estilos.claro : ""}`}
      aria-label={titulo}
    >
      <h2>{titulo}</h2>
      {bajada && <p className={estilos.bajada}>{bajada}</p>}

      <div
        className={estilos.escenario}
        ref={escenario}
        style={{
          height: `${alto + 64}px`,
          "--centro-y": `${alto / 2}px`,
          /* El escenario se angosta con el abanico: si no, en una
             tablet las flechas se quedaban contra los bordes de la
             pantalla, a trescientos píxeles de la foto más cercana.
             Medirlo angostado es lo que hace falta: la cuenta de arriba
             ya no lo deja crecer más que esto. */
          maxWidth: angosto ? `${ANGOSTO_TOPE}px` : undefined,
        }}
        onKeyDown={alApretar}
        onTouchStart={alApoyar}
        onTouchEnd={alLevantar}
      >
        <button
          type="button"
          className={`${estilos.flecha} ${estilos.izquierda}`}
          onClick={() => mover(-1)}
          aria-label="Trabajo anterior"
        >
          ←
        </button>
        <button
          type="button"
          className={`${estilos.flecha} ${estilos.derecha}`}
          onClick={() => mover(1)}
          aria-label="Trabajo siguiente"
        >
          →
        </button>

        {fotos.map((foto, i) => {
          /* Cuántos lugares hay entre esta foto y la del medio, contando
             por el camino más corto: así las de la izquierda dan números
             negativos y las de la derecha, positivos. */
          let paso = (((i - centro) % total) + total) % total;
          if (paso > total / 2) paso -= total;

          const distancia = Math.abs(paso);
          const lado = Math.sign(paso) || 1;

          /* Los lugares del teléfono van en fracción del ancho; los de
             escritorio, en píxeles del lienzo por la escala. La unidad
             de los dos casos está arriba, que también la usa el alto
             del escenario. */
          const tabla = angosto ? LUGARES_ANGOSTO : LUGARES;
          const afuera = angosto ? AFUERA_ANGOSTO : AFUERA;

          const lugar = tabla[distancia] ?? afuera;
          const visible = distancia < tabla.length;
          const x = (visible ? lugar.x : afuera.x) * lado * unidad;

          const ancho = lugar.w * unidad;
          const alto = angosto ? ancho * PROPORCION : lugar.h * escala;
          const seVe = visible;

          return (
            <figure
              key={foto.src}
              className={estilos.foto}
              style={{
                width: `${ancho}px`,
                height: `${alto}px`,
                left: `calc(50% + ${x}px)`,
                opacity: seVe ? 1 : 0,
                pointerEvents: seVe ? "auto" : "none",
                /* En el teléfono las fotos están una encima de otra, y
                   la que entra tiene que quedar arriba: si no, la que
                   sale la tapa mientras se desvanece y el fundido se
                   ve sucio. En escritorio el apilado lo da el orden,
                   que es el que el abanico necesita. */
                zIndex: angosto ? (seVe ? 2 : 1) : undefined,
              }}
            >
              <button
                type="button"
                /* De los costados, al centro; la del medio, ampliada.

                   Si el toque viene de cerrar un deslizamiento, no
                   hace nada: el dedo ya movió el abanico y abrir
                   además la foto sería una sorpresa. */
                onClick={() => {
                  if (arrastro.current) {
                    arrastro.current = false;
                    return;
                  }
                  if (paso) mover(paso);
                  else abrir(foto.clave);
                }}
                aria-label={
                  distancia === 0
                    ? `Ampliar ${foto.titulo}`
                    : `Ver ${foto.titulo}`
                }
                aria-current={distancia === 0 ? "true" : "false"}
                tabIndex={visible ? 0 : -1}
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  width={foto.ancho}
                  height={foto.alto}
                  /* Lo que mide la del medio en cada caso: en el
                     teléfono, el 60% de la pantalla; en escritorio,
                     los 298 del lienzo. */
                  sizes="(max-width: 60rem) 60vw, 300px"
                />
              </button>

              {/* El rótulo va encima de la foto, sobre el degradado. Solo
                  se lee en las que tienen tamaño para mostrarlo.

                  En el teléfono, solo en la del medio: las vecinas
                  asoman cortadas por el borde de la pantalla, y el
                  rótulo se cortaba con ellas —«Fotografía
                  gastronómica» se leía «astronómica»—. Las fotos solas
                  ya dicen que hay más, y el nombre se lee al traerlas
                  al centro. */}
              <figcaption
                className={distancia === 0 ? estilos.centrado : ""}
                style={{
                  opacity:
                    visible && (distancia === 0 || (!angosto && ancho >= 90))
                      ? 1
                      : 0,
                }}
              >
                {foto.titulo}
              </figcaption>
            </figure>
          );
        })}
      </div>

      {visor}
    </section>
  );
}
