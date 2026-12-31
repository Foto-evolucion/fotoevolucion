"use client";

import { useState } from "react";
import Link from "next/link";
import estilos from "./AceptarTerminos.module.css";

/**
 * El cierre de la página de Términos: la declaración de aceptación y el
 * paso al formulario.
 *
 * Reemplaza lo que en la versión en papel eran tres renglones de texto
 * —«ME NOTIFICO ESTAR DE ACUERDO Y ACEPTO TODAS LAS CONDICIONES», «*Este
 * campo es obligatorio» y «Aceptar»—. En un papel eso se lee y se firma;
 * acá se tilda y se sigue, que es lo mismo pero en pantalla. Por eso
 * esos renglones salieron de los `.txt`: no son texto del documento, son
 * la mecánica del formulario.
 *
 * **El botón no se puede tocar hasta que la casilla esté tildada.** No
 * se usa `disabled` a secas: un botón deshabilitado desaparece del
 * recorrido del tabulador y no le dice nada a quien usa lector de
 * pantalla. Con `aria-disabled` sigue siendo alcanzable y anuncia que
 * está inactivo, y el clic se frena a mano.
 *
 * Es un componente de cliente porque necesita recordar si la casilla
 * está tildada. La página que lo contiene sigue siendo estática.
 */
export default function AceptarTerminos({ hrefInscripcion, nombreCurso }) {
  const [acepta, setAcepta] = useState(false);

  return (
    <section className={estilos.bloque} aria-labelledby="aceptacion">
      <h2 className={estilos.titulo} id="aceptacion">
        Aceptación
      </h2>

      <label className={estilos.check}>
        <input
          type="checkbox"
          checked={acepta}
          onChange={(evento) => setAcepta(evento.target.checked)}
          aria-describedby="aceptacion-obligatoria"
        />
        <span>
          Me notifico estar de acuerdo y acepto todas las condiciones del{" "}
          {nombreCurso}.
        </span>
      </label>

      <p className={estilos.obligatorio} id="aceptacion-obligatoria">
        * Este campo es obligatorio.
      </p>

      <Link
        href={hrefInscripcion}
        className={estilos.boton}
        aria-disabled={!acepta}
        tabIndex={acepta ? undefined : -1}
        onClick={(evento) => {
          if (!acepta) evento.preventDefault();
        }}
      >
        Continuar con la inscripción
      </Link>
    </section>
  );
}
