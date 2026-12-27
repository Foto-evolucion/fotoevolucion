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
 * cuadro. Se mueve con las flechas o tocando cualquiera de los
 * costados, que trae esa foto al centro. Tocando la del medio se abre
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

  /*
    En un teléfono el abanico no entra: son cinco fotos a lo ancho
    pensadas para un escenario de 1250 px, y encogerlo todo dejaba las
    de los costados en 47 px —ilegibles, y además hacía bajar archivos
    de 640 px para dibujarlos en 47—. Ahí se muestra una sola foto, del
    ancho de la pantalla, y se pasa de una a otra con las mismas flechas.
    Las demás siguen en el documento, transparentes y en el mismo lugar,
    así el cambio es un fundido y no un salto.
  */
  const [sola, setSola] = useState(false);
  useEffect(() => {
    const consulta = window.matchMedia("(max-width: 60rem)");
    const mirar = () => setSola(consulta.matches);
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

  /* Con una sola foto manda el ancho de la pantalla; con el abanico,
     la escala. */
  const anchoSolo = caja;
  const altoSolo = (anchoSolo * LUGARES[0].h) / LUGARES[0].w;
  const alto = sola ? altoSolo : ALTO_BASE * escala;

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
        style={{ height: `${alto + 64}px`, "--centro-y": `${alto / 2}px` }}
        onKeyDown={alApretar}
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
          const lugar = LUGARES[distancia] ?? AFUERA;
          const visible = distancia < LUGARES.length;
          const x =
            distancia < LUGARES.length
              ? lugar.x * Math.sign(paso)
              : AFUERA.x * lado;

          const ancho = sola ? anchoSolo : lugar.w * escala;
          const alto = sola ? altoSolo : lugar.h * escala;
          /* Con una sola foto, todas comparten el lugar del medio: la
             que está en turno se ve y las demás quedan transparentes
             detrás, listas para el fundido. */
          const seVe = sola ? distancia === 0 : visible;

          return (
            <figure
              key={foto.src}
              className={estilos.foto}
              style={{
                width: `${ancho}px`,
                height: `${alto}px`,
                left: sola ? "50%" : `calc(50% + ${x * escala}px)`,
                opacity: seVe ? 1 : 0,
                pointerEvents: seVe ? "auto" : "none",
              }}
            >
              <button
                type="button"
                /* De los costados, al centro; la del medio, ampliada. */
                onClick={() => (paso ? mover(paso) : abrir(foto.clave))}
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
                  /* En pantallas angostas la foto ocupa el ancho
                      entero, no el 60% que ocupaba en el abanico. */
                  sizes="(max-width: 60rem) 96vw, 300px"
                />
              </button>

              {/* El rótulo va encima de la foto, sobre el degradado. Solo
                  se lee en las que tienen tamaño para mostrarlo. */}
              <figcaption
                className={distancia === 0 ? estilos.centrado : ""}
                style={{
                  opacity: visible && (distancia === 0 || ancho >= 90) ? 1 : 0,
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
