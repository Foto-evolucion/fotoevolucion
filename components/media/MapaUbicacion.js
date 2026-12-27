"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import estilos from "./MapaUbicacion.module.css";

/**
 * El mapa de la escuela, dibujado por nosotros.
 *
 * Antes era un `<iframe>` de Google. Se fue por un motivo concreto: el
 * mapa se dibujaba con una medida que no era la del marco —quedaba un
 * recorte chico arriba a la izquierda y el resto en gris— y no había
 * forma de corregirlo desde acá. Se probó la URL que usa la maqueta de
 * la diseñadora, recargar el marco y cambiarle el tamaño para forzar un
 * redibujado: ninguna de las tres lo arregló, porque lo que falla pasa
 * adentro del iframe y es de Google.
 *
 * Con Leaflet y los mapas de OpenStreetMap, las piezas del mapa son
 * imágenes nuestras dentro de nuestro HTML: miden lo que les decimos y
 * se achican y agrandan con la página como cualquier otra cosa.
 *
 * De paso, el pie está en todas las páginas del sitio, así que esto
 * saca de todas ellas el JavaScript que Google bajaba para cada mapa.
 *
 * Lo que trae el diseño se conserva: la tarjeta, el pin sobre la
 * puerta y el enlace a Google Maps, que lo pone quien lo usa.
 */
export default function MapaUbicacion({
  lat,
  lng,
  zoom = 17,
  titulo,
  className = "",
}) {
  const caja = useRef(null);
  useEffect(() => {
    const nodo = caja.current;
    if (!nodo) return;

    let mapa;
    let vivo = true;

    const armar = async () => {
      const L = (await import("leaflet")).default;
      /* Entre el pedido y la respuesta la persona pudo haber cambiado
         de página. */
      if (!vivo || !caja.current) return;

      mapa = L.map(nodo, {
        center: [lat, lng],
        zoom,
        /* La rueda del mouse sigue siendo de la página: si hiciera zoom
           acá, bajar por el pie quedaría trabado sobre el mapa. Para
           acercar están los botones. */
        scrollWheelZoom: false,
        /* El arrastre sí, con el mouse y con el dedo: es lo que se
           espera de un mapa y es lo que hacía el de Google. En un
           teléfono eso significa que, para seguir bajando, el dedo va
           al costado del mapa y no encima.

           Se probó el otro camino —un dedo pasa la página, dos mueven
           el mapa, como hace Google Maps—: Leaflet solo arranca el
           arrastre con un dedo, con dos hace zoom, así que no sale sin
           sumar otro agregado. */
        keyboard: true,
        /* Sin el «Leaflet |» que la librería antepone: lo que la
           licencia pide es la autoría de los mapas, no la de la
           herramienta que los dibuja. */
        attributionControl: false,
      });

      L.control.attribution({ prefix: false }).addTo(mapa);

      /*
        Con el dedo: uno pasa la página, dos mueven el mapa.

        En un teléfono el mapa ocupa el ancho entero, así que si se
        quedara con el arrastre de un dedo no se podría seguir bajando
        por el pie. Es lo mismo que hace el mapa de Google, y por eso
        quien intenta con un dedo recibe el aviso: si no, parece roto.

        Con mouse no hay nada de esto: se arrastra y listo.
      */
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        /* La licencia de OpenStreetMap pide la atribución a la vista. */
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(mapa);

      /* El pin va como dibujo y no como imagen: así toma el celeste de
         la marca y no depende de un archivo que el empaquetador
         tendría que encontrar. */
      L.marker([lat, lng], {
        title: titulo,
        alt: titulo,
        /* El pin no hace nada al activarlo: es una marca, no un botón.
           Sin esto Leaflet lo deja en el recorrido del tabulador y
           quien navega con el teclado se topa con una parada muda. */
        keyboard: false,
        icon: L.divIcon({
          className: estilos.pin,
          html: `<svg viewBox="0 0 24 32" width="30" height="40" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12c0 8.4 12 20 12 20s12-11.6 12-20c0-6.6-5.4-12-12-12z" fill="var(--celeste)"/><circle cx="12" cy="12" r="4.4" fill="#fff"/></svg>`,
          iconSize: [30, 40],
          /* La punta del pin, no su centro, es la que señala. */
          iconAnchor: [15, 40],
        }),
      }).addTo(mapa);
    };

    /* No se arma hasta que está por entrar en pantalla: el mapa del pie
       vive al final de todas las páginas y casi nadie llega. */
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observador.disconnect();
        armar();
      },
      { rootMargin: "200px" },
    );
    observador.observe(nodo);

    return () => {
      vivo = false;
      observador.disconnect();
      mapa?.remove();
    };
  }, [lat, lng, zoom, titulo]);

  return (
    <div className={`${estilos.marco} ${className}`}>
      <div ref={caja} className={estilos.lienzo} aria-label={titulo} />
    </div>
  );
}
