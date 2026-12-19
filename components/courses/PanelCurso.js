"use client";

import { useId, useRef, useState } from "react";
import estilos from "./PanelCurso.module.css";

/**
 * Los datos del curso: modalidad y temario.
 *
 * Con los dos paneles son pestañas; con uno solo queda el rótulo y el
 * contenido debajo, sin nada que apretar. El diseño lo resuelve así
 * porque el Curso Profesional, que no tiene turnos que mostrar al lado,
 * usa los dos paneles apilados y a la vista.
 *
 * El alto lo fija el panel más largo: los dos ocupan la misma celda de
 * la grilla y el que no está elegido queda invisible pero puesto. Si se
 * sacara del todo, la página pegaría un salto al cambiar de pestaña.
 */
export default function PanelCurso({ paneles, apilado = false }) {
  const [elegido, setElegido] = useState(0);
  const base = useId();
  const botones = useRef([]);

  /* Flechas para moverse entre pestañas, como en cualquier pestaña del
     sistema: quien llega con el teclado no tiene que tabular de más. */
  function alApretar(evento) {
    if (apilado) return;
    const ultimo = paneles.length - 1;
    let destino = null;
    if (evento.key === "ArrowRight") destino = elegido === ultimo ? 0 : elegido + 1;
    else if (evento.key === "ArrowLeft") destino = elegido === 0 ? ultimo : elegido - 1;
    else if (evento.key === "Home") destino = 0;
    else if (evento.key === "End") destino = ultimo;
    if (destino === null) return;
    evento.preventDefault();
    setElegido(destino);
    botones.current[destino]?.focus();
  }

  if (apilado) {
    return (
      <>
        {paneles.map((panel) => (
          <section key={panel.titulo} className={estilos.bloque}>
            <div className={estilos.pestanas}>
              <span className={estilos.rotulo}>{panel.titulo}</span>
            </div>
            <div className={estilos.panel}>{panel.contenido}</div>
          </section>
        ))}
      </>
    );
  }

  return (
    <div className={estilos.caja}>
      <div className={estilos.pestanas} role="tablist">
        {paneles.map((panel, i) => (
          <button
            key={panel.titulo}
            ref={(nodo) => {
              botones.current[i] = nodo;
            }}
            type="button"
            role="tab"
            id={`${base}-t${i}`}
            aria-selected={i === elegido}
            aria-controls={`${base}-p${i}`}
            tabIndex={i === elegido ? 0 : -1}
            onClick={() => setElegido(i)}
            onKeyDown={alApretar}
          >
            {panel.titulo}
          </button>
        ))}
      </div>

      {paneles.map((panel, i) => (
        <div
          key={panel.titulo}
          className={estilos.panel}
          id={`${base}-p${i}`}
          role="tabpanel"
          aria-labelledby={`${base}-t${i}`}
          hidden={i !== elegido}
        >
          {panel.contenido}
        </div>
      ))}
    </div>
  );
}
