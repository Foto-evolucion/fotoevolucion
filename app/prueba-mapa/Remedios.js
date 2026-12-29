"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import estilos from "./prueba.module.css";

/*
  Los dos casos de la prueba que necesitan JavaScript. Son los dos
  candidatos a arreglo: si el marco se dibuja mal porque se compuso
  cuando la página todavía no estaba quieta, volver a pedirlo —o
  moverle el tamaño un píxel— lo obliga a rehacerse.

  Temporal, se borra con la página de prueba.
*/

export function MarcoQueRecarga({ n }) {
  const [clave, setClave] = useState(0);

  useEffect(() => {
    /* Después de que la página terminó de acomodarse. */
    const t = setTimeout(() => setClave((c) => c + 1), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={estilos.marco}>
      <iframe
        key={clave}
        src={site.mapaIncrustado}
        title={`Caso ${n}`}
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export function MarcoConPulso({ n }) {
  const marco = useRef(null);

  useEffect(() => {
    const caja = marco.current;
    if (!caja) return;
    const t = setTimeout(() => {
      const f = caja.querySelector("iframe");
      if (!f) return;
      /* Un píxel menos y de vuelta: el marco tiene que recalcular. */
      f.style.width = "99%";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          f.style.width = "100%";
        });
      });
    }, 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={estilos.marco} ref={marco}>
      <iframe
        src={site.mapaIncrustado}
        title={`Caso ${n}`}
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
