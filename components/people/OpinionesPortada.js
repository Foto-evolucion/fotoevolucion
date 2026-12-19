"use client";

import { useMemo, useState } from "react";
import { resumenGoogle } from "@/content/reviews";
import FichaOpinion from "./FichaOpinion";
import Ventana from "@/components/ui/Ventana";
import estilos from "./OpinionesPortada.module.css";

/**
 * Las opiniones de Google en la portada.
 *
 * Tres tarjetas en el mismo lugar: la del medio al frente y las dos de
 * los costados corridas, encogidas y apagadas. Las flechas rotan cuál
 * está al frente, y tocar una de los costados la trae.
 *
 * Las tarjetas no se mueven por posición sino por `transform`, todas
 * apiladas en la misma celda de una grilla: así la altura del bloque es
 * la de la más alta y no cambia al pasar de una a otra.
 *
 * Se muestran recortadas a cuatro renglones. "Leer más" abre la reseña
 * entera, y las fotos que alguien subió con su opinión se amplían.
 */
export default function OpinionesPortada({ opiniones }) {
  /* Primero las que traen fotos: son las que lucen la tarjeta. */
  const lista = useMemo(
    () =>
      [...opiniones].sort(
        (a, b) => (b.fotos?.length > 0) - (a.fotos?.length > 0)
      ),
    [opiniones]
  );

  const total = lista.length;
  const mitad = Math.floor(total / 2);
  const [centro, setCentro] = useState(0);
  const [abierta, setAbierta] = useState(null);
  const [foto, setFoto] = useState(null);

  /* Dónde queda cada tarjeta respecto de la del centro, en el camino
     más corto: con cinco opiniones, la cuarta está a -2 y no a +3. */
  const posicion = (i) => (((i - centro + total + mitad) % total) - mitad);

  const girar = (paso) => setCentro((c) => (c + paso + total) % total);

  if (!total) return null;

  return (
    <div className={estilos.bloque}>
      <p className={estilos.calificacion}>
        <span>
          <span className={estilos.estrellas} aria-hidden="true">
            ★★★★★
          </span>
          <b>{String(resumenGoogle.puntuacion).replace(".", ",")}</b>
          <span>{resumenGoogle.cantidad} opiniones de Google</span>
        </span>
      </p>

      <div
        className={estilos.pila}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Opiniones de Google"
      >
        <div className={estilos.celda}>
          {lista.map((opinion, i) => {
            const p = Math.max(-2, Math.min(2, posicion(i)));
            return (
              <FichaOpinion
                key={opinion.autor}
                opinion={opinion}
                posicion={p}
                onElegir={() => p && girar(p > 0 ? 1 : -1)}
                onAbrir={() => setAbierta(opinion)}
                onAmpliar={setFoto}
              />
            );
          })}
        </div>

        <button
          type="button"
          className={`${estilos.flecha} ${estilos.anterior}`}
          onClick={() => girar(-1)}
          aria-label="Opinión anterior"
        >
          ‹
        </button>
        <button
          type="button"
          className={`${estilos.flecha} ${estilos.siguiente}`}
          onClick={() => girar(1)}
          aria-label="Opinión siguiente"
        >
          ›
        </button>
      </div>

      <a
        className={estilos.verMas}
        href={resumenGoogle.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ver más opiniones en Google (se abre en una pestaña nueva)"
      >
        Ver más opiniones <span aria-hidden="true">↗</span>
      </a>

      {/* La reseña entera, sin recortar. */}
      {abierta && (
        <Ventana etiqueta={`Opinión de ${abierta.autor}`} alCerrar={() => setAbierta(null)}>
          <div className={estilos.completa}>
            <FichaOpinion opinion={abierta} completa onAmpliar={setFoto} />
          </div>
        </Ventana>
      )}

      {/* Una foto de una reseña, ampliada. */}
      {foto && (
        <Ventana etiqueta={foto.alt} alCerrar={() => setFoto(null)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={estilos.ampliada}
            src={`/images/opiniones/${foto.archivo}`}
            alt={foto.alt}
          />
        </Ventana>
      )}
    </div>
  );
}
