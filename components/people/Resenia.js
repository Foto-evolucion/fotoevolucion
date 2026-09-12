"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { IconoEstrella, IconoGoogle } from "@/components/ui/Iconos";
import {
  tonoAvatar,
  inicialesAutor,
  fechaLegible,
  resumenGoogle,
} from "@/content/reviews";
import estilos from "./Resenia.module.css";

/**
 * Una reseña de Google.
 *
 * El texto vive en una ventana de lectura de alto fijo. "Leer más" no
 * estira la tarjeta: convierte esa ventana en un área que se desplaza.
 *
 * Es a propósito. Estirándola, la fila entera cambiaba de alto con cada
 * reseña —de +24px a +292px según cuál—, y la sección se movía una
 * cantidad distinta cada vez. Con la ventana fija la tarjeta mide siempre
 * lo mismo, abierta o cerrada, y nada de lo que está más abajo se corre.
 *
 * El botón solo aparece si el texto no entra, cosa que se mide después de
 * pintar: una reseña que entera ocupa menos que la ventana no muestra un
 * botón que no haría nada.
 *
 * Si está desplegada o no lo decide el carrusel, no la tarjeta: así abrir
 * una cierra la anterior y nunca queda más de una abierta.
 *
 * Se conservan los saltos de línea y los emojis originales.
 *
 * Cada tarjeta lleva el logo de Google, enlazado a la ficha real. Sin esa
 * señal las reseñas se leen como inventadas, por más que sean textuales:
 * lo que convence no es el texto sino poder comprobar de dónde salió.
 *
 * Sobre la foto de perfil del autor: no se muestra, y es a propósito.
 *
 * Esas fotos viven en los servidores de Google y son propiedad de cada
 * persona, no de la escuela. Republicarlas en un sitio propio significa
 * usar la imagen personal de alguien sin su permiso, y además las URLs de
 * Google cambian sin aviso, así que tarde o temprano quedarían rotas.
 *
 * En su lugar va la inicial sobre un color derivado del nombre —siempre
 * el mismo para la misma persona—, que es exactamente lo que hace Google
 * cuando alguien no tiene foto de perfil.
 */
export default function Resenia({ resenia, abierta = false, onAlternar }) {
  const tono = tonoAvatar(resenia.autor);
  const fecha = fechaLegible(resenia.fecha);

  const textoRef = useRef(null);
  const [seCorta, setSeCorta] = useState(false);

  useEffect(() => {
    const nodo = textoRef.current;
    if (!nodo) return;

    /* La misma cuenta sirve en los dos estados, porque la caja mide igual
       en los dos: cerrada el contenido desborda el recorte, abierta
       desborda la ventana de lectura. Si desborda, hay más para leer, y el
       botón tiene sentido — abierta, para poder volver a cerrarla. */
    const medir = () => {
      setSeCorta(nodo.scrollHeight > nodo.clientHeight + 2);
    };

    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(nodo);
    return () => observador.disconnect();
  }, [resenia.texto]);

  /* Al cerrarla, el texto vuelve al principio.
   *
   * Abierta, la caja se desplaza por dentro. Al cerrarla vuelve el recorte
   * pero la posicion de desplazamiento no se reinicia sola, asi que la
   * tarjeta quedaba mostrando el medio de la resenia en lugar de sus
   * primeras lineas: parecia que el boton no habia hecho nada.
   *
   * Va en un efecto y no en el clic porque cerrarse no siempre es cosa
   * suya: abrir otra resenia cierra esta, y por ahi no pasa ningun clic.
   *
   * Y es de layout para que ocurra antes de que el navegador pinte. Con un
   * efecto comun se alcanza a ver un cuadro con el texto corrido antes de
   * que salte al principio.
   */
  useLayoutEffect(() => {
    if (!abierta && textoRef.current) {
      textoRef.current.scrollTop = 0;
    }
  }, [abierta]);

  return (
    <article className={estilos.tarjeta}>
      <header className={estilos.cabecera}>
        <span
          className={estilos.avatar}
          style={{ backgroundColor: tono.fondo, color: tono.texto }}
          aria-hidden="true"
        >
          {inicialesAutor(resenia.autor)}
        </span>

        <span className={estilos.identidad}>
          <span className={estilos.autor}>{resenia.autor}</span>
          {fecha && <span className={estilos.fecha}>{fecha}</span>}
        </span>

        {resumenGoogle.url ? (
          <a
            className={estilos.google}
            href={resumenGoogle.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver las opiniones en Google"
            title="Ver las opiniones en Google"
          >
            <IconoGoogle size={22} />
          </a>
        ) : (
          <span className={estilos.google}>
            <IconoGoogle size={22} />
          </span>
        )}
      </header>

      <span
        className={estilos.estrellas}
        role="img"
        aria-label={`${resenia.puntuacion} de 5 estrellas`}
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <IconoEstrella
            key={i}
            size={15}
            className={i < resenia.puntuacion ? estilos.llena : estilos.vacia}
          />
        ))}
      </span>

      <blockquote
        ref={textoRef}
        className={`${estilos.texto} ${abierta ? estilos.abierta : ""}`}
      >
        {resenia.texto}
      </blockquote>

      {seCorta ? (
        <button
          type="button"
          className={estilos.leerMas}
          onClick={onAlternar}
          aria-expanded={abierta}
        >
          {abierta ? "Leer menos" : "Leer más"}
        </button>
      ) : (
        /* Una resenia que entra entera no lleva boton, pero su lugar se
           reserva igual: si no, esa tarjeta cierra antes que las demas y
           el hueco se lee como si le faltara algo.

           Es el mismo elemento con el mismo texto y las mismas reglas, solo
           que invisible, para que la caja mida exactamente lo que mediria
           el boton. Y no depende del largo de las resenias, que lo escribe
           cada persona en Google y no lo decide la escuela. */
        <span
          className={`${estilos.leerMas} ${estilos.leerMasHueco}`}
          aria-hidden="true"
        >
          Leer más
        </span>
      )}
    </article>
  );
}
