"use client";

import { useState } from "react";
import estilos from "@/app/director/director.module.css";

/**
 * Un bloque del currículum de Omar, con su botón de "Ver todo".
 *
 * El diseño muestra de entrada unos pocos y esconde el resto detrás del
 * botón: la lista entera son ochenta y siete renglones entre los tres
 * bloques, y abrir la página con eso no lo lee nadie.
 *
 * Los escondidos van igual en el documento, con `hidden`. Así los
 * buscadores los leen completos y quien llega con un lector de pantalla
 * los encuentra al desplegar, sin tener que esperar a que algo cargue.
 */
export default function BloqueTrayectoria({ numero, titulo, items }) {
  const [abierto, setAbierto] = useState(false);

  const ocultos = items.filter((item) => !item.visible).length;

  return (
    <section className={estilos.bloque}>
      <div className={estilos.cabecera}>
        <span className={estilos.numero}>
          {String(numero).padStart(2, "0")}
        </span>
        <h3>{titulo}</h3>

        {ocultos > 0 && (
          <button
            type="button"
            className={estilos.verTodo}
            aria-expanded={abierto}
            onClick={() => setAbierto((v) => !v)}
          >
            <span>
              {abierto ? "Ver menos" : `Ver todo · ${ocultos} más`}
            </span>
            <i aria-hidden="true" />
          </button>
        )}
      </div>

      <ul className={estilos.fichas}>
        {items.map((item) => (
          <li
            key={item.que + (item.anio ?? "")}
            className={estilos.ficha}
            hidden={!item.visible && !abierto}
          >
            {item.anio && <span className={estilos.anio}>{item.anio}</span>}
            <b>{item.que}</b>
            {item.detalle && (
              <span className={estilos.detalle}>{item.detalle}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
