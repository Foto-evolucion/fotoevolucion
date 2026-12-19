"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  director,
  ctaDirector,
  premiosPortada,
  fotosDirectorPortada,
} from "@/content/personas";
import { IconoGlobo, IconoBalanza, IconoTrofeo } from "@/components/ui/Iconos";
import estilos from "./DirectorPortada.module.css";

const ICONOS = { globo: IconoGlobo, balanza: IconoBalanza, trofeo: IconoTrofeo };

/**
 * Omar Perera en la portada: el texto a la izquierda y, a la derecha,
 * su retrato con dos fotos suyas asomando en las esquinas.
 *
 * Las dos fotos de los costados flotan apenas y se apartan del cursor
 * como si estuvieran colgadas de un resorte. Es un detalle, así que se
 * desactiva entero si la persona pidió menos movimiento.
 *
 * Los tres círculos de la izquierda son los reconocimientos: muestran
 * su globo de texto al pasar el mouse, y también al tocarlos, que es
 * lo único que hay en una pantalla táctil.
 */
export default function DirectorPortada() {
  const { retrato, arriba, abajo } = fotosDirectorPortada;
  const composicionRef = useRef(null);
  const [abierto, setAbierto] = useState(null);

  /* Los globos se cierran al tocar fuera o con Escape. */
  useEffect(() => {
    if (abierto === null) return;
    const cerrar = () => setAbierto(null);
    const alTeclear = (e) => {
      if (e.key === "Escape") setAbierto(null);
    };
    document.addEventListener("click", cerrar);
    window.addEventListener("keydown", alTeclear);
    return () => {
      document.removeEventListener("click", cerrar);
      window.removeEventListener("keydown", alTeclear);
    };
  }, [abierto]);

  /* El resorte de las dos fotas laterales. Se escribe directo sobre el
     DOM, cuadro a cuadro: pasar por el estado de React sesenta veces
     por segundo para mover dos imágenes no tiene sentido. */
  useEffect(() => {
    const caja = composicionRef.current;
    if (!caja) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const piezas = [...caja.querySelectorAll("[data-flota]")].map((el) => ({
      el,
      x: 0, y: 0, giro: 0,
      vx: 0, vy: 0, vgiro: 0,
      destinoX: 0, destinoY: 0, destinoGiro: 0,
    }));
    if (!piezas.length) return;

    let cuadro = 0;

    const paso = () => {
      let viva = false;
      for (const p of piezas) {
        /* Acelera hacia el destino y se frena por rozamiento: eso es lo
           que da el rebote en vez de un deslizamiento parejo. */
        p.vx += (p.destinoX - p.x) * 0.07;
        p.vy += (p.destinoY - p.y) * 0.07;
        p.vgiro += (p.destinoGiro - p.giro) * 0.07;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.vgiro *= 0.84;
        p.x += p.vx;
        p.y += p.vy;
        p.giro += p.vgiro;

        const quieta =
          Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(p.vgiro) +
            Math.abs(p.destinoX - p.x) + Math.abs(p.destinoY - p.y) <= 0.02;
        if (!quieta) viva = true;

        p.el.style.translate = `${p.x.toFixed(2)}px ${p.y.toFixed(2)}px`;
        p.el.style.rotate = `${p.giro.toFixed(3)}deg`;
      }
      cuadro = viva ? requestAnimationFrame(paso) : 0;
    };

    const arrancar = () => {
      if (!cuadro) cuadro = requestAnimationFrame(paso);
    };

    const alMover = (e) => {
      for (const p of piezas) {
        const caja = p.el.getBoundingClientRect();
        /* Se descuenta el desplazamiento actual para medir siempre
           contra el lugar de reposo, no contra el de ahora. */
        const cx = caja.left + caja.width / 2 - p.x;
        const cy = caja.top + caja.height / 2 - p.y;
        const dx = (e.clientX - cx) / (caja.width / 2 + 4);
        const dy = (e.clientY - cy) / (caja.height / 2 + 4);
        const encima = Math.abs(dx) <= 1 && Math.abs(dy) <= 1;
        p.destinoX = encima ? -dx * 7 : 0;
        p.destinoY = encima ? -dy * 7 : 0;
        p.destinoGiro = encima ? dx * 3.5 : 0;
      }
      arrancar();
    };

    const alSalir = () => {
      for (const p of piezas) {
        p.destinoX = 0;
        p.destinoY = 0;
        p.destinoGiro = 0;
      }
      arrancar();
    };

    caja.addEventListener("pointermove", alMover);
    caja.addEventListener("pointerleave", alSalir);
    return () => {
      caja.removeEventListener("pointermove", alMover);
      caja.removeEventListener("pointerleave", alSalir);
      if (cuadro) cancelAnimationFrame(cuadro);
    };
  }, []);

  return (
    <section className={estilos.seccion} data-tono="claro">
      <div className={estilos.dos}>
        <div>
          <small className={estilos.rol}>{director.rol}</small>
          <h2 className={estilos.nombre}>{director.nombre}</h2>
          {director.parrafosPortada.map((parrafo) => (
            <p key={parrafo} className={estilos.parrafo}>
              {parrafo}
            </p>
          ))}
          <Link className={estilos.boton} href="/director">
            {ctaDirector}
          </Link>
        </div>

        <div className={estilos.composicion} ref={composicionRef}>
          <ul className={estilos.premios}>
            {premiosPortada.map((premio, i) => {
              const Icono = ICONOS[premio.icono];
              return (
                <li key={premio.titulo}>
                  <button
                    type="button"
                    className={`${estilos.premio} ${abierto === i ? estilos.premioAbierto : ""}`}
                    aria-label={premio.titulo}
                    onClick={(e) => {
                      e.stopPropagation();
                      setAbierto(abierto === i ? null : i);
                    }}
                  >
                    <Icono />
                    <span className={estilos.globo} role="tooltip">
                      <b>{premio.titulo}</b>
                      {premio.texto}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <figure className={estilos.arriba} data-flota>
            <Image
              src={arriba.src}
              alt={arriba.alt}
              width={560}
              height={680}
              sizes="20vw"
              style={{ objectPosition: arriba.encuadre }}
            />
            <figcaption>{arriba.nombre}</figcaption>
          </figure>

          <div className={estilos.retrato}>
            <Image
              src={retrato.src}
              alt={retrato.alt}
              width={900}
              height={900}
              sizes="(max-width: 60rem) 100vw, 25vw"
            />
          </div>

          <figure className={estilos.abajo} data-flota>
            <Image
              src={abajo.src}
              alt={abajo.alt}
              width={560}
              height={767}
              sizes="20vw"
              style={{ objectPosition: abajo.encuadre }}
            />
            <figcaption>{abajo.nombre}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
