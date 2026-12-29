"use client";

import { useEffect, useRef, useState } from "react";
import { linkWhatsApp, mensajes, hayWhatsApp } from "@/lib/whatsapp";
import estilos from "./CierrePortada.module.css";

/**
 * El cierre de la portada: una franja clara con la invitación, y un
 * personaje que asoma desde abajo cuando se llega al final.
 *
 * El personaje son tres capas apiladas: el cuerpo, la pupila y los
 * brillos del ojo. La del medio se mueve, así que el ojo sigue al
 * cursor sin que haya que redibujar nada más.
 *
 * El dibujo no dice nada que no esté escrito al lado, así que sus
 * imágenes y el globo van ocultos para los lectores de pantalla. Pero el
 * conjunto **se puede tocar y abre WhatsApp**: lo pidió la escuela el
 * 26/12/2026. El diseño lo deja decorativo, sin enlace.
 *
 * Por eso el envoltorio es un `<a>` con su propia etiqueta, y no un
 * `<div aria-hidden>`: un enlace que recibe el foco no puede estar
 * escondido para quien no ve. Si no hay número cargado vuelve a ser un
 * div decorativo, para no dejar un enlace que no lleva a ningún lado.
 */

/* Medidas del dibujo, sobre su tamaño original de 220×154: dónde está
   el centro del ojo y dónde arranca la pupila en reposo. */
const OJO = { x: 105.5, y: 77 };
const PUPILA = { x: 101.1, y: 72.23 };
const ANCHO_DIBUJO = 220;
/* Cuánto se corre la pupila como mucho, y a qué distancia del cursor
   deja de importar acercarse más. */
const RECORRIDO = 6;
const ALCANCE = 260;
/* Si el cursor se queda quieto un rato, el ojo vuelve al frente. */
const ESPERA = 3500;

export default function CierrePortada({ titulo, bajada }) {
  const seccionRef = useRef(null);
  const personajeRef = useRef(null);
  const pupilaRef = useRef(null);
  const [asomado, setAsomado] = useState(false);

  /* Asoma al entrar en pantalla, una sola vez. */
  useEffect(() => {
    const seccion = seccionRef.current;
    if (!seccion) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas[0].isIntersecting) return;
        setAsomado(true);
        observador.disconnect();
      },
      { threshold: 0.55 }
    );
    observador.observe(seccion);
    return () => observador.disconnect();
  }, []);

  /* El ojo sigue al cursor. */
  useEffect(() => {
    const personaje = personajeRef.current;
    const pupila = pupilaRef.current;
    if (!personaje || !pupila) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let destinoX = 0, destinoY = 0, x = 0, y = 0;
    let ultimoMovimiento = 0;
    let cuadro = 0;

    const paso = () => {
      cuadro = 0;
      if (performance.now() - ultimoMovimiento > ESPERA) {
        destinoX = 0;
        destinoY = 0;
      }
      x += (destinoX - x) * 0.18;
      y += (destinoY - y) * 0.18;
      pupila.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`;
      if (
        Math.abs(destinoX - x) > 0.05 ||
        Math.abs(destinoY - y) > 0.05 ||
        destinoX ||
        destinoY
      ) {
        cuadro = requestAnimationFrame(paso);
      }
    };

    const apuntar = (evento) => {
      const caja = personaje.getBoundingClientRect();
      const escala = caja.width / ANCHO_DIBUJO;
      const centroX = caja.left + OJO.x * escala;
      const centroY = caja.top + OJO.y * escala;
      const dx = evento.clientX - centroX;
      const dy = evento.clientY - centroY;
      /* Normalizado: la dirección la da el cursor y la distancia solo
         decide cuánto, hasta el tope. */
      const distancia = Math.hypot(dx, dy) || 1;
      const cuanto = Math.min(distancia / ALCANCE, 1) * RECORRIDO;
      destinoX = (OJO.x + (dx / distancia) * cuanto - PUPILA.x) * escala;
      destinoY = (OJO.y + (dy / distancia) * cuanto - PUPILA.y) * escala;
      ultimoMovimiento = performance.now();
      if (!cuadro) cuadro = requestAnimationFrame(paso);
    };

    window.addEventListener("pointermove", apuntar, { passive: true });
    window.addEventListener("pointerdown", apuntar, { passive: true });
    return () => {
      window.removeEventListener("pointermove", apuntar);
      window.removeEventListener("pointerdown", apuntar);
      if (cuadro) cancelAnimationFrame(cuadro);
    };
  }, []);

  const Envoltorio = hayWhatsApp ? "a" : "div";
  const propsEnvoltorio = hayWhatsApp
    ? {
        href: linkWhatsApp(mensajes.cierrePortada),
        target: "_blank",
        rel: "noopener noreferrer",
        /* Lo que el dibujo dice sin palabras, dicho para quien no lo ve.
           El "¡Estoy listo!" del globo no alcanza: fuera de la imagen no
           se entiende a qué. */
        "aria-label": "Consultanos por WhatsApp",
      }
    : { "aria-hidden": "true" };

  return (
    <section className={estilos.seccion} ref={seccionRef} id="contacto">
      <div className="contenedor">
        <h2 className={estilos.titulo}>{titulo}</h2>
        <p className={estilos.bajada}>{bajada}</p>
      </div>

      <Envoltorio
        className={`${estilos.mascota} ${asomado ? estilos.asomada : ""}`}
        {...propsEnvoltorio}
      >
        <svg
          className={estilos.globo}
          aria-hidden="true"
          viewBox="0 0 250 98"
          width="250"
          height="98"
        >
          <path
            d="M30 0H220A30 30 0 0 1 250 30V36A30 30 0 0 1 220 66H218L219 97L196 66H30A30 30 0 0 1 0 36V30A30 30 0 0 1 30 0Z"
            fill="#47aee9"
          />
          <text
            x="125"
            y="40"
            textAnchor="middle"
            fill="#fff"
            fontFamily="Archivo, Arial, sans-serif"
            fontWeight="900"
            fontSize="20"
            letterSpacing=".8"
          >
            ¡ESTOY LISTO!
          </text>
        </svg>

        <div className={estilos.personaje} ref={personajeRef}>
          {/*
            Las tres van con `fetchPriority="low"`, igual que las cintas
            de «Hecho en clase» y por el mismo motivo: React 19 precarga
            sola toda imagen que se renderiza en el servidor sin diferir,
            y estas están en el cierre de la portada, abajo de todo. Son
            32 KB pidiéndose con la misma prioridad que la foto del
            encabezado, que es la única que importa para el LCP.

            Con `low`, React saltea el preload pero las sigue pidiendo
            igual, que es lo que hace falta: la pupila la mueve un `ref`
            apenas carga, así que diferirlas no es opción.

            No aparecían al medir en local: el servidor de desarrollo no
            emite estos preloads. Salieron recién midiendo producción.
          */}
          {/* eslint-disable @next/next/no-img-element */}
          <img className={estilos.capa} src="/images/mascota/cuerpo.png" alt="" width="220" height="154" fetchPriority="low" />
          <img className={estilos.pupila} ref={pupilaRef} src="/images/mascota/pupila.png" alt="" width="63" height="64" fetchPriority="low" />
          <img className={estilos.capa} src="/images/mascota/brillos.png" alt="" width="220" height="154" fetchPriority="low" />
          {/* eslint-enable @next/next/no-img-element */}
        </div>
      </Envoltorio>
    </section>
  );
}
