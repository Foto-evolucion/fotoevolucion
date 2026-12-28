import { site } from "@/content/site";
import estilos from "./MapaUbicacion.module.css";

/**
 * El mapa de la escuela: el incrustado de Google, como en el diseño.
 *
 * No lleva JavaScript propio. El `loading="lazy"` del navegador alcanza
 * para que el mapa no se pida hasta que está por entrar en pantalla, y
 * eso importa porque el pie está en todas las páginas del sitio y casi
 * nadie llega hasta el final.
 *
 * Sobre el recorte que se ve en el modo «Dispositivo» de las
 * herramientas de desarrollo de Chrome —el mapa dibujado chico arriba a
 * la izquierda y el resto en gris—: es de ese modo, no del sitio. Está
 * medido. Con densidad de pantalla 1 llena el marco; con 2 y con 3 se
 * dibuja justo a 1/densidad. En una ventana de verdad, aun forzando
 * densidad 2, llena el marco. Pasa igual con las dos direcciones de
 * incrustado que publica Google, y no lo cambian el `lazy`, los
 * atributos de medida, un pulso de tamaño, volver a montar el marco ni
 * insertarlo una vez que la página terminó de acomodarse: las seis se
 * probaron. No hay nada que corregir de este lado.
 *
 * Una sola pieza para los dos lugares donde va —el pie y /contacto—,
 * que antes eran dos marcos sueltos con estilos repetidos. Las medidas
 * las pone quien lo usa, porque en cada lugar son distintas.
 */
export default function MapaUbicacion({ titulo, className = "" }) {
  if (!site.mapaIncrustado) return null;

  return (
    <div className={`${estilos.marco} ${className}`}>
      <iframe
        src={site.mapaIncrustado}
        title={titulo}
        loading="lazy"
        /* Google necesita saber de qué sitio viene el pedido para
           servir el mapa; `no-referrer-when-downgrade` se lo dice sin
           filtrar nada cuando la otra punta no es segura. */
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
