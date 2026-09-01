"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { imagen } from "@/content/imagenes";
import {
  IconoCerrar,
  IconoFlecha,
  IconoExpandir,
} from "@/components/ui/Iconos";
import Placeholder from "@/components/ui/Placeholder";
import estilos from "./Galeria.module.css";

/**
 * Galería con vista ampliada.
 *
 * Usa <dialog> nativo en lugar de una librería: el elemento ya trae foco
 * atrapado, cierre con Escape y capa de fondo, así que evitamos sumar
 * una dependencia para replicar lo que el navegador hace solo.
 *
 * Las flechas del teclado navegan entre fotos. Las imágenes pendientes no
 * abren el visor, porque no habría nada que ampliar.
 *
 * Dentro del visor se montan también la foto anterior y la siguiente,
 * ocultas. Es lo que hace que pasar de una a otra sea instantáneo: sin
 * eso, cada cambio disparaba la descarga de una imagen grande recién en
 * ese momento y se notaba el tirón.
 *
 * `variante="portada"` alterna el desfase vertical de las fotos, que es
 * el aire editorial que tenía la galería de la Home. Se agregó para que
 * esa galería también amplíe al hacer clic, sin duplicar el visor.
 *
 * `variante="obra"` es la de /director: tres columnas fijas, sin desfase.
 */
/*
  La grilla base ya son dos columnas en celular y tres desde 48rem. Cada
  variante decide unicamente que pasa de 64rem para arriba.
*/
const CLASES_VARIANTE = {
  /* La portada se queda en tres, con el desfase alternado. */
  portada: "escalonada",
  /* La obra del director tambien se queda en tres, sin desfase: son seis
     fotos y de a cuatro quedarian dos sueltas en la segunda fila. */
  obra: null,
};

export default function Galeria({ items, variante }) {
  /* `completa` sube a cuatro y es lo que se usa cuando no se pide nada. */
  const nombre =
    variante in CLASES_VARIANTE ? CLASES_VARIANTE[variante] : "completa";
  const claseVariante = nombre ? estilos[nombre] : "";

  const [activa, setActiva] = useState(null);
  const dialogoRef = useRef(null);

  const fotos = items.map((item) => imagen(item.clave));
  const disponibles = fotos.filter((foto) => !foto.pendiente);

  const abrir = (indice) => {
    setActiva(indice);
    dialogoRef.current?.showModal();
  };


  const cerrar = useCallback(() => {
    dialogoRef.current?.close();
    setActiva(null);
  }, []);

  /* Cierra al tocar fuera de la foto.

     El contenedor de adentro ocupa toda la pantalla, asi que no alcanza
     con poner el cierre en el <dialog>: el clic nunca le llegaba. Lo que
     distingue "fuera" de "sobre la foto" es donde nacio el evento. Si
     nacio en el elemento que tiene el handler, el clic cayo en el vacio
     alrededor; si nacio en la imagen, el pie o un boton, el target es
     otro y no se cierra. */
  const clicAlFondo = useCallback(
    (evento) => {
      if (evento.target === evento.currentTarget) cerrar();
    },
    [cerrar]
  );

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

    // El <dialog> cierra solo con Escape; sincronizamos nuestro estado.
    const alCerrar = () => setActiva(null);

    dialogo.addEventListener("keydown", alTeclear);
    dialogo.addEventListener("close", alCerrar);

    return () => {
      dialogo.removeEventListener("keydown", alTeclear);
      dialogo.removeEventListener("close", alCerrar);
    };
  }, [mover]);

  const foto = activa !== null ? disponibles[activa] : null;

  /* Índices a montar: la actual y sus dos vecinas, para que el navegador
     ya las tenga descargadas cuando se navegue. */
  const total = disponibles.length;
  const aMontar =
    activa === null
      ? []
      : [...new Set([(activa - 1 + total) % total, activa, (activa + 1) % total])];

  return (
    <>
      <ul className={`${estilos.grilla} ${claseVariante}`}>
        {fotos.map((item, indice) => {
          const indiceVisor = disponibles.indexOf(item);

          if (item.pendiente) {
            return (
              <li key={item.clave} className={estilos.item}>
                <div className={estilos.pendiente}>
                  <Placeholder
                    descripcion={item.alt}
                    clave={item.clave}
                    ancho={item.ancho}
                    alto={item.alto}
                    nota={item.nota}
                  />
                </div>
              </li>
            );
          }

          return (
            <li key={item.clave} className={estilos.item}>
              <button
                type="button"
                className={estilos.disparador}
                onClick={() => abrir(indiceVisor)}
                aria-label={`Ampliar: ${item.alt}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.ancho}
                  height={item.alto}
                  sizes="(max-width: 48rem) 100vw, (max-width: 64rem) 50vw, 33vw"
                  className={estilos.imagen}
                  loading={indice < 3 ? undefined : "lazy"}
                  priority={indice < 3}
                />

                {/* Indicador propio en vez del cursor de lupa del sistema,
                    que cambia de aspecto según el sistema operativo. */}
                <span className={estilos.ampliar} aria-hidden="true">
                  <IconoExpandir width={20} height={20} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog ref={dialogoRef} className={estilos.visor} onClick={clicAlFondo}>
        {foto && (
          <div
            className={estilos.visorCuerpo}
            onClick={clicAlFondo}
          >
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
                      src={item.src}
                      alt={indice === activa ? item.alt : ""}
                      width={item.ancho}
                      height={item.alto}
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

            {disponibles.length > 1 && (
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
                  {activa + 1} / {disponibles.length}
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
    </>
  );
}
