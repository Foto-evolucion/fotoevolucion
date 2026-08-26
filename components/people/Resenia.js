"use client";

import { useEffect, useRef, useState } from "react";
import { IconoEstrella } from "@/components/ui/Iconos";
import { tonoAvatar, inicialesAutor, fechaLegible } from "@/content/reviews";
import estilos from "./Resenia.module.css";

/**
 * Una reseña de Google.
 *
 * El texto se recorta a seis líneas y se expande con "Leer más". El botón
 * solo aparece si el texto realmente se está cortando, cosa que se mide
 * después de pintar: una reseña de dos renglones no muestra un botón que
 * no haría nada.
 *
 * Se conservan los saltos de línea y los emojis originales.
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
export default function Resenia({ resenia }) {
  const tono = tonoAvatar(resenia.autor);
  const fecha = fechaLegible(resenia.fecha);

  const textoRef = useRef(null);
  const [seCorta, setSeCorta] = useState(false);
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    const nodo = textoRef.current;
    if (!nodo) return;

    const medir = () => {
      // Con el recorte aplicado, si el contenido no entra, sobresale.
      setSeCorta(nodo.scrollHeight > nodo.clientHeight + 2);
    };

    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(nodo);
    return () => observador.disconnect();
  }, [resenia.texto]);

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

      {seCorta && (
        <button
          type="button"
          className={estilos.leerMas}
          onClick={() => setAbierta((previo) => !previo)}
        >
          {abierta ? "Leer menos" : "Leer más"}
        </button>
      )}
    </article>
  );
}
