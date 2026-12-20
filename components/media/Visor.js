"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { imagen } from "@/content/imagenes";
import { IconoCerrar, IconoFlecha } from "@/components/ui/Iconos";
import estilos from "./Visor.module.css";

/**
 * Vista ampliada de una foto, compartida por todas las galerías del sitio.
 *
 * Usa `<dialog>` nativo en lugar de una librería: el elemento ya trae foco
 * atrapado, cierre con Escape y capa de fondo, así que evitamos sumar una
 * dependencia para replicar lo que el navegador hace solo.
 *
 * Las flechas del teclado navegan entre fotos. Se cierra con la X, con
 * Escape, o tocando fuera de la imagen.
 *
 * Dentro del visor se montan también la foto anterior y la siguiente,
 * ocultas. Es lo que hace que pasar de una a otra sea instantáneo: sin
 * eso, cada cambio disparaba la descarga de una imagen grande recién en
 * ese momento y se notaba el tirón.
 *
 * ---
 *
 * Esto vivía dentro de `Galeria`. Se separó cuando dejó de ser exclusivo
 * de esa grilla: las de los cursos y las de instituto tienen su propio
 * diseño —mosaico, collage escalonado— y meterlas en `Galeria` las
 * aplanaba. Con el visor aparte, cada grilla conserva su forma y abre la
 * misma vista ampliada.
 *
 * Se usa así:
 *
 *   const { fotos, abrir, visor } = useVisor(claves);
 *   …
 *   <button onClick={() => abrir(foto.clave)}>…</button>
 *   {visor}
 */
export function useVisor(claves) {
  const fotos = claves.map((clave) => imagen(clave));

  /* Las pendientes no entran: no habría nada que ampliar. Igual se
     devuelven en `fotos`, para que la grilla dibuje su hueco. */
  const disponibles = fotos.filter((foto) => !foto.pendiente);

  const [activa, setActiva] = useState(null);
  const dialogoRef = useRef(null);

  /* Recibe la clave y no la posición: quien llama tiene la lista
     completa, con pendientes incluidas, y los índices de las dos no
     coinciden. Por clave y no por el objeto porque `imagen()` devuelve
     uno nuevo en cada llamada: comparar por identidad fallaba si el que
     llama resolvía la foto por su cuenta. */
  const abrir = useCallback(
    (clave) => {
      const indice = disponibles.findIndex((foto) => foto.clave === clave);
      if (indice === -1) return;
      setActiva(indice);
      dialogoRef.current?.showModal();
    },
    [disponibles]
  );

  const cerrar = useCallback(() => {
    dialogoRef.current?.close();
    setActiva(null);
  }, []);

  const mover = useCallback(
    (delta) => {
      setActiva((previo) => {
        if (previo === null) return previo;
        const total = disponibles.length;
        return (previo + delta + total) % total;
      });
    },
    [disponibles.length]
  );

  useEffect(() => {
    const dialogo = dialogoRef.current;
    if (!dialogo) return;

    const alTeclear = (evento) => {
      if (evento.key === "ArrowRight") {
        evento.preventDefault();
        mover(1);
      } else if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        mover(-1);
      }
    };

    /* El <dialog> cierra solo con Escape; sincronizamos nuestro estado. */
    const alCerrar = () => setActiva(null);

    dialogo.addEventListener("keydown", alTeclear);
    dialogo.addEventListener("close", alCerrar);

    return () => {
      dialogo.removeEventListener("keydown", alTeclear);
      dialogo.removeEventListener("close", alCerrar);
    };
  }, [mover]);

  const visor = (
    <Visor
      ref={dialogoRef}
      disponibles={disponibles}
      activa={activa}
      cerrar={cerrar}
      mover={mover}
    />
  );

  return { fotos, disponibles, abrir, visor };
}

function Visor({ ref, disponibles, activa, cerrar, mover }) {
  const foto = activa === null ? null : disponibles[activa];
  const total = disponibles.length;

  /* Cierra al tocar fuera de la foto.
     El cuerpo ocupa toda la pantalla, así que no alcanza con poner el
     cierre en el <dialog>: el clic nunca le llegaba. Lo que distingue
     "fuera" de "sobre la foto" es dónde nació el evento. Si nació en el
     elemento que tiene el handler, cayó en el vacío de alrededor; si
     nació en la imagen, el pie o un botón, el target es otro. */
  const clicAlFondo = (evento) => {
    if (evento.target === evento.currentTarget) cerrar();
  };

  /* La anterior y la siguiente se montan ocultas, ya descargadas. */
  const aMontar =
    activa === null
      ? []
      : [...new Set([(activa - 1 + total) % total, activa, (activa + 1) % total])];

  return (
    <dialog ref={ref} className={estilos.visor} onClick={clicAlFondo}>
      {foto && (
        <div className={estilos.visorCuerpo} onClick={clicAlFondo}>
          <button
            type="button"
            className={estilos.cerrar}
            onClick={cerrar}
            aria-label="Cerrar vista ampliada"
          >
            <IconoCerrar />
          </button>

          <figure className={estilos.figura}>
            <div className={estilos.lienzo}>
              {aMontar.map((indice) => {
                const item = disponibles[indice];
                return (
                  <Image
                    key={item.clave}
                    /* La ampliada: si la foto trae original sin recortar,
                       es esa; si no, la misma que se ve en la página. */
                    src={item.ampliada.src}
                    alt={indice === activa ? item.alt : ""}
                    width={item.ampliada.ancho}
                    height={item.ampliada.alto}
                    sizes="90vw"
                    priority
                    className={`${estilos.visorImagen} ${
                      indice === activa ? estilos.visorActiva : ""
                    }`}
                    aria-hidden={indice === activa ? undefined : "true"}
                  />
                );
              })}
            </div>
            <figcaption className={estilos.pie}>
              <span>{foto.titulo ?? foto.alt}</span>
              {/* Los TyC del Curso Profesional ceden los derechos
                  "siempre mencionando la autoría". */}
              {foto.autor && (
                <span className={estilos.autor}>Foto: {foto.autor}</span>
              )}
            </figcaption>
          </figure>

          {total > 1 && (
            <div className={estilos.controles}>
              <button
                type="button"
                className={estilos.flecha}
                onClick={() => mover(-1)}
                aria-label="Foto anterior"
              >
                <IconoFlecha className={estilos.flechaIzquierda} />
              </button>
              <span className={estilos.contador}>
                {activa + 1} / {total}
              </span>
              <button
                type="button"
                className={estilos.flecha}
                onClick={() => mover(1)}
                aria-label="Foto siguiente"
              >
                <IconoFlecha />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
