"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { imagen } from "@/content/imagenes";
import { IconoCerrar, IconoFlecha, IconoCamara } from "@/components/ui/Iconos";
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
 */
export default function Galeria({ items }) {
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

  return (
    <>
      <ul className={estilos.grilla}>
        {fotos.map((item, indice) => {
          const indiceVisor = disponibles.indexOf(item);

          if (item.pendiente) {
            return (
              <li key={item.clave} className={estilos.item}>
                <div className={estilos.pendiente}>
                  <IconoCamara />
                  <span className={estilos.pendienteClave}>{item.clave}</span>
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
              </button>
            </li>
          );
        })}
      </ul>

      <dialog ref={dialogoRef} className={estilos.visor} onClick={cerrar}>
        {foto && (
          <div
            className={estilos.visorCuerpo}
            onClick={(evento) => evento.stopPropagation()}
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
              <Image
                src={foto.src}
                alt={foto.alt}
                width={foto.ancho}
                height={foto.alto}
                sizes="90vw"
                className={estilos.visorImagen}
              />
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
