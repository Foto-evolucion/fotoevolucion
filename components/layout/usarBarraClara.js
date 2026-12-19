"use client";

import { useEffect, useRef, useState } from "react";
import { esRutaClara } from "@/lib/tono";

/**
 * Decide si la barra de navegación va en su versión clara, mirando lo
 * que tiene debajo en ese momento.
 *
 * La barra flota por encima de todo y el sitio alterna franjas oscuras
 * con franjas claras —la del director y el cierre, en la portada—, así
 * que no alcanza con mirar la ruta: a mitad de scroll la barra queda
 * sobre un fondo claro y en vidrio oscuro deja de leerse.
 *
 * El diseño resuelve esto midiendo. En cada cuadro de scroll sondea
 * cinco puntos repartidos a lo ancho de la barra, sobre la línea que le
 * pasa por el centro, y calcula el brillo de lo que hay detrás. Si tres
 * de los cinco dan claro, la barra se da vuelta. Esto está copiado de
 * ahí, incluidos los números.
 *
 * El valor inicial sale de la ruta para que la primera pintura ya salga
 * bien en las páginas que se sabe que son claras, antes de que la sonda
 * llegue a correr.
 */

/* Dónde se sondea, en fracciones del ancho de la barra. */
const PUNTOS = [0.12, 0.3, 0.5, 0.7, 0.9];
/* Brillo —luminancia relativa, 0 a 1— a partir del cual un punto cuenta
   como claro, y cuántos hacen falta para dar vuelta la barra. */
const UMBRAL_CLARO = 0.62;
const PUNTOS_NECESARIOS = 3;
/* Red de seguridad para lo que cambia sin que haya scroll: una sección
   que termina de cargar, una foto que entra. Se frena con la pestaña en
   segundo plano. */
const REVISION_PERIODICA = 1000;

/**
 * Brillo de un color CSS, o null si es tan transparente que lo que
 * manda es lo que tiene detrás.
 */
function luminancia(color) {
  const n = color.match(/[\d.]+/g);
  if (!n) return null;
  const alfa = n.length > 3 ? Number(n[3]) : 1;
  if (alfa < 0.5) return null;
  return (0.2126 * n[0] + 0.7152 * n[1] + 0.0722 * n[2]) / 255;
}

/**
 * Brillo de lo que hay en un punto de la pantalla. Baja por la pila de
 * elementos hasta encontrar uno que pinte algo opaco.
 *
 * Una foto, un video o un degradado con imagen cuentan como oscuros
 * —devuelven 0—: no se les puede sacar un color y el diseño prefiere
 * equivocarse para el lado del vidrio oscuro, que sobre una foto
 * cualquiera se lee bien.
 */
function brilloEn(x, y, cabecera) {
  for (const elemento of document.elementsFromPoint(x, y)) {
    /* La propia barra no cuenta: estaría midiéndose a sí misma. */
    if (cabecera.contains(elemento)) continue;

    const etiqueta = elemento.tagName;
    if (
      etiqueta === "IMG" ||
      etiqueta === "VIDEO" ||
      etiqueta === "CANVAS" ||
      etiqueta === "svg"
    ) {
      return 0;
    }

    const estilo = getComputedStyle(elemento);
    const imagen = estilo.backgroundImage;
    if (imagen && imagen !== "none" && !imagen.includes("gradient")) return 0;

    const brillo = luminancia(estilo.backgroundColor);
    if (brillo !== null) return brillo;
  }
  return 0;
}

export default function usarBarraClara(ruta) {
  const cabecera = useRef(null);
  const [claro, setClaro] = useState(() => esRutaClara(ruta));

  useEffect(() => {
    const nodo = cabecera.current;
    if (!nodo) return undefined;

    let pedido = 0;

    function medir() {
      pedido = 0;
      const caja = nodo.getBoundingClientRect();
      if (!caja.width) return;

      const y = caja.top + caja.height / 2;
      let claros = 0;
      for (const fraccion of PUNTOS) {
        if (brilloEn(caja.left + caja.width * fraccion, y, nodo) > UMBRAL_CLARO) {
          claros += 1;
        }
      }
      setClaro(claros >= PUNTOS_NECESARIOS);
    }

    /* Una medición por cuadro como mucho: el scroll dispara muchísimos
       eventos y cada medición recorre la pila de elementos cinco veces. */
    function agendar() {
      if (!pedido) pedido = requestAnimationFrame(medir);
    }

    let reloj = 0;
    function arrancarReloj() {
      if (!reloj && !document.hidden) {
        reloj = setInterval(agendar, REVISION_PERIODICA);
      }
    }
    function frenarReloj() {
      clearInterval(reloj);
      reloj = 0;
    }
    function alCambiarVisibilidad() {
      if (document.hidden) frenarReloj();
      else {
        arrancarReloj();
        agendar();
      }
    }

    addEventListener("scroll", agendar, { passive: true });
    addEventListener("resize", agendar);
    document.addEventListener("visibilitychange", alCambiarVisibilidad);
    arrancarReloj();
    agendar();

    return () => {
      cancelAnimationFrame(pedido);
      frenarReloj();
      removeEventListener("scroll", agendar);
      removeEventListener("resize", agendar);
      document.removeEventListener("visibilitychange", alCambiarVisibilidad);
    };
    /* La ruta entra como dependencia para volver a medir al cambiar de
       página: el contenido de abajo es otro y el scroll no se mueve. */
  }, [ruta]);

  return [claro, cabecera];
}
