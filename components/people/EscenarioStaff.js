"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { IconoInstagram } from "@/components/ui/Iconos";
import Placeholder from "@/components/ui/Placeholder";
import { imagen } from "@/content/imagenes";
import { ctaDirector } from "@/content/personas";
import estilos from "./EscenarioStaff.module.css";

/**
 * El equipo, como lo arma el diseño: una foto grande a la izquierda y el
 * resto en miniatura abajo, con la ficha de quien esté elegido al lado.
 *
 * La mecánica es un carrusel por ranuras. Cada integrante tiene su
 * posición fija en la lista, pero lo que decide dónde se dibuja es la
 * **ranura**: cuántos lugares hay entre él y el elegido, dando la vuelta
 * al final. El elegido ocupa la ranura 0 —la foto grande—, el siguiente
 * la 1, y así. Las dos últimas ranuras están fuera de cuadro, una a cada
 * lado, y son las que hacen que las miniaturas entren y salgan por los
 * costados en vez de aparecer de la nada.
 *
 * Toda la animación la hace el CSS: cada ranura tiene su posición y su
 * tamaño, y la transición se encarga del viaje. Acá solo se reparte el
 * número de ranura.
 */

/* Cuánto tarda la ficha en apagarse antes de cambiar de texto. Es más
   corto que el viaje de las fotos a propósito: el texto nuevo ya está
   puesto cuando la foto grande termina de llegar. */
const ESPERA_FICHA = 180;

export default function EscenarioStaff({ personas }) {
  const [elegido, setElegido] = useState(0);
  /* Mientras cambia, la ficha se desvanece. Es un estado aparte del
     elegido porque van a destiempo: las fotos salen enseguida y el
     texto espera a estar invisible para cambiar. */
  const [cambiando, setCambiando] = useState(false);
  const [mostrado, setMostrado] = useState(0);
  const reloj = useRef(null);
  const escenario = useRef(null);
  /* Qué ranura tenía cada uno en el dibujo anterior, para saber quién
     dio la vuelta. Ver el efecto de más abajo. */
  const ranurasPrevias = useRef(null);

  const total = personas.length;

  const ir = useCallback(
    (destino) => {
      const i = ((destino % total) + total) % total;
      if (i === elegido) return;
      setElegido(i);
      setCambiando(true);
      clearTimeout(reloj.current);
      reloj.current = setTimeout(() => {
        setMostrado(i);
        setCambiando(false);
      }, ESPERA_FICHA);
    },
    [elegido, total]
  );

  /* Las flechas del teclado mueven el escenario, como en el diseño. No
     cuando se está escribiendo en un campo, claro. */
  useEffect(() => {
    function alApretar(evento) {
      if (evento.target.closest?.("input, textarea, select")) return;
      if (evento.key === "ArrowRight") ir(elegido + 1);
      else if (evento.key === "ArrowLeft") ir(elegido - 1);
    }
    addEventListener("keydown", alApretar);
    return () => removeEventListener("keydown", alApretar);
  }, [elegido, ir]);

  /*
    El que da la vuelta no viaja: se desvanece donde está.

    Las ranuras son un círculo, y en el punto donde se cierra hay un
    salto largo. La 5 está al borde derecho, fuera de cuadro, esperando
    para entrar; la que le sigue está en el extremo opuesto, pegada a la
    izquierda y escondida detrás de la foto grande. Pasar de una a la
    otra cruza el escenario entero. Animar ese tramo se ve como una foto
    volando de punta a punta. Así que a ese —y solo a ese— se le apaga el
    viaje para el dibujo en el que cambia: se mueve de una vez, con el
    desvanecido tapando el cambio.

    Cuál es "la que le sigue" depende de cuánta gente haya: con siete es
    la ranura 6, y con seis el círculo se cierra antes y es la 0. De ahí
    el `% total`. No alcanza con mirar la 0: con siete integrantes, ir de
    la 0 a la 6 no mueve nada, porque las dos están a la izquierda.

    Va en un efecto de maquetado y no en una clase porque el navegador
    tiene que ver la transición apagada **antes** de enterarse de la
    posición nueva; un dibujo más tarde ya sería un viaje empezado. El
    `offsetWidth` es lo que lo obliga a mirar ahora.
  */
  useLayoutEffect(() => {
    const previas = ranurasPrevias.current;
    const ahora = personas.map((_, i) => (i - elegido + total) % total);
    ranurasPrevias.current = ahora;
    if (!previas || !escenario.current) return;

    const botones = escenario.current.querySelectorAll("[data-ranura]");
    const BORDE = 5;
    const escondida = (BORDE + 1) % total;
    ahora.forEach((ranura, i) => {
      const antes = previas[i];
      const daLaVuelta =
        (antes === BORDE && ranura === escondida) ||
        (antes === escondida && ranura === BORDE);
      if (!daLaVuelta) return;
      const boton = botones[i];
      if (!boton) return;
      boton.style.transition = "opacity .4s";
      void boton.offsetWidth;
      boton.style.transition = "";
    });
  }, [elegido, personas, total]);

  useEffect(() => () => clearTimeout(reloj.current), []);


  return (
    <>
      <div className={estilos.escenario} ref={escenario}>
        {personas.map((integrante, i) => {
          const ranura = (i - elegido + total) % total;
          const foto = imagen(integrante.imagen);
          return (
            <button
              key={integrante.nombre}
              type="button"
              className={estilos.retrato}
              data-ranura={ranura}
              style={{ order: ranura }}
              onClick={() => ir(i)}
              aria-current={ranura === 0 ? "true" : "false"}
              /* De la quinta ranura en adelante están fuera de cuadro:
                 no se ven y no se pueden apretar, así que tampoco
                 reciben el tabulador. */
              tabIndex={ranura >= 5 ? -1 : 0}
              aria-label={`Ver a ${integrante.nombre}`}
            >
              {/* El nombre ya lo dice el `aria-label` del botón, así que
                  la foto va sin texto alterno: con los dos, un lector de
                  pantalla lo diría dos veces. */}
              {foto.pendiente ? (
                <Placeholder
                  descripcion={foto.alt}
                  clave={foto.clave}
                  ancho={foto.ancho}
                  alto={foto.alto}
                  nota={foto.nota}
                />
              ) : (
                <Image
                  src={foto.src}
                  alt=""
                  width={foto.ancho}
                  height={foto.alto}
                  sizes="(max-width: 60rem) 120px, 45vw"
                  priority={i === 0}
                />
              )}
            </button>
          );
        })}

        {/* El enlace al Instagram del que está en cuadro. Va sobre la foto
            grande y no en la columna de texto, que es donde lo pone el
            diseño: lo pidió la escuela el 26/12/2026. Por eso es uno solo
            y vive acá, fuera de las fichas. */}
        {personas[mostrado]?.instagram ? (
          <a
            className={`${estilos.instagram} ${cambiando ? estilos.apagada : ""}`}
            href={personas[mostrado].instagram}
            target="_blank"
            rel="noopener"
            aria-label={`Instagram de ${personas[mostrado].nombre}`}
          >
            <IconoInstagram size={22} />
          </a>
        ) : null}

        {/*
          Las fichas están todas en el documento y se muestra una.
          Podría escribirse solo la elegida, pero entonces la página que
          llega al navegador tendría una sola bio, y el equipo
          es casi todo lo que /staff tiene para contar. Así el contenido
          está una vez, sin copias escondidas aparte.
        */}
        <div
          className={`${estilos.ficha} ${cambiando ? estilos.apagada : ""}`}
          aria-live="polite"
        >
          {personas.map((integrante, i) => (
            <article key={integrante.nombre} hidden={i !== mostrado}>
              <p className={estilos.numero}>#{i + 1}</p>
              <h2>{integrante.nombre}</h2>
              <p className={estilos.rol}>{integrante.especialidad}</p>
              <p className={estilos.bio}>{integrante.bio}</p>

              {/* Solo quien tiene página propia; hoy es Omar. El texto
                  no está escrito acá: mientras su trayectoria no esté
                  confirmada dice "Conocé al director", para no prometer
                  algo que esa página todavía no muestra. El diseño pone
                  la versión con trayectoria. */}
              {integrante.enlace ? (
                <Link className={estilos.boton} href={integrante.enlace}>
                  {ctaDirector}
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      <div className={estilos.mandos}>
        <button
          type="button"
          className={estilos.flecha}
          onClick={() => ir(elegido - 1)}
          aria-label="Integrante anterior"
        >
          ←
        </button>
        <button
          type="button"
          className={estilos.flecha}
          onClick={() => ir(elegido + 1)}
          aria-label="Integrante siguiente"
        >
          →
        </button>
        <span className={estilos.cuenta}>
          {String(mostrado + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
      </div>

    </>
  );
}
