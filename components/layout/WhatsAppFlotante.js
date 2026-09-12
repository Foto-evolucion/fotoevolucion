"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { linkWhatsApp, hayWhatsApp, mensajeDesde } from "@/lib/whatsapp";
import { IconoWhatsApp } from "@/components/ui/Iconos";
import estilos from "./WhatsAppFlotante.module.css";

/* Iman: cuanto se corre el boton hacia el cursor. */
const RADIO = 90; // desde donde empieza a sentirlo, en px
const TIRON = 0.35; // cuanto tira, una vez pesada la cercania
const TOPE = 8; // cuanto se corre como maximo

/**
 * Botón flotante permanente, pedido en el punto 9 del brief.
 * No estaba en ninguno de los bocetos.
 *
 * Si todavía no está cargado el número en el entorno, no se renderiza:
 * es preferible que no aparezca a que aparezca y no lleve a ningún lado.
 *
 * Es de cliente para leer la ruta y para el imán: el mensaje prellenado
 * dice desde qué página escribe la persona, así la escuela sabe qué
 * estuvo mirando antes de consultar.
 *
 * Va solo con el ícono. La etiqueta "Consultar" ya estaba oculta en
 * celular; sacarla también en escritorio deja el botón redondo, igual que
 * el de volver arriba que tiene justo encima. El nombre accesible lo
 * sigue dando el `aria-label`.
 */
export default function WhatsAppFlotante() {
  const ruta = usePathname();
  const botonRef = useRef(null);

  /* El boton se corre unos pixeles hacia el cursor cuando pasa cerca.
   *
   * Escribe dos variables CSS en lugar de tocar `transform` directamente:
   * asi el hover puede seguir usando su propio desplazamiento sin que uno
   * pise al otro, porque los dos se suman en la misma regla.
   *
   * No corre si no hay mouse -en un celular no hay a que acercarse- ni si
   * la persona pidio menos movimiento.
   */
  useEffect(() => {
    const nodo = botonRef.current;
    if (!nodo) return;

    const hayMouse = window.matchMedia("(pointer: fine)").matches;
    const quiereMovimiento = !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!hayMouse || !quiereMovimiento) return;

    let pendiente = null;

    const mover = (evento) => {
      const x = evento.clientX;
      const y = evento.clientY;
      if (pendiente) return; // un calculo por cuadro, no por evento
      pendiente = requestAnimationFrame(() => {
        pendiente = null;
        const caja = nodo.getBoundingClientRect();
        const dx = x - (caja.left + caja.width / 2);
        const dy = y - (caja.top + caja.height / 2);
        const distancia = Math.hypot(dx, dy);

        if (distancia > RADIO) {
          nodo.style.setProperty("--iman-x", "0px");
          nodo.style.setProperty("--iman-y", "0px");
          return;
        }

        /* La cercania pesa. Vale 0 justo en el borde del radio y 1 encima
           del boton, asi que el tiron aparece de a poco al acercarse en
           lugar de encenderse de golpe al cruzar una linea invisible.

           Antes faltaba esto y el desplazamiento era proporcional a la
           distancia sola: el boton se corria MAS cuanto mas lejos estaba
           el mouse, que es al reves de como tira un iman. Y como el tope
           cortaba enseguida, desde los 33px hacia afuera quedaba clavado
           en un corrimiento constante, sin gradiente: no se percibia. */
        const cercania = 1 - distancia / RADIO;

        const acotar = (valor) =>
          Math.max(-TOPE, Math.min(TOPE, valor * cercania * TIRON));

        nodo.style.setProperty("--iman-x", `${acotar(dx)}px`);
        nodo.style.setProperty("--iman-y", `${acotar(dy)}px`);
      });
    };

    window.addEventListener("pointermove", mover, { passive: true });
    return () => {
      window.removeEventListener("pointermove", mover);
      if (pendiente) cancelAnimationFrame(pendiente);
    };
  }, []);

  if (!hayWhatsApp) return null;

  return (
    <a
      ref={botonRef}
      className={estilos.boton}
      href={linkWhatsApp(mensajeDesde(ruta, "flotante"))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
    >
      <IconoWhatsApp size={26} />
    </a>
  );
}
