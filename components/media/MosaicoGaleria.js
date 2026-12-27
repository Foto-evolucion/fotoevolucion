"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import estilos from "./MosaicoGaleria.module.css";

/**
 * El mosaico de la galería, tal como lo arma el diseño.
 *
 * Las fotos van de a ocho, en tres filas de proporciones fijas: tres
 * arriba, tres en el medio y dos abajo, más altas. Esos números no son
 * anchos sino pesos de reparto —cada pieza se lleva su parte del ancho
 * de la fila—, así que el mosaico se adapta a cualquier pantalla sin
 * perder la forma.
 *
 * Arranca mostrando el primer bloque de ocho y "ver más" va sumando los
 * que siguen, de a uno.
 *
 * El bloque siguiente se baja antes de que lo pidan: en cuanto el botón
 * "ver más" asoma en pantalla, ya se está descargando. Para cuando lo
 * aprietan, las fotos están en la caché del navegador y aparecen de una.
 * Antes la descarga arrancaba recién con el clic y se veían los huecos
 * llenándose de a uno.
 *
 * Al tocar una foto se abre a pantalla completa, con flechas para pasar
 * de una a otra y el número de cuál se está mirando. Las dos vecinas se
 * bajan mientras tanto, así pasar de una a otra es inmediato, y el marco
 * no cambia de forma hasta que la foto nueva está lista: si cambiara
 * antes, la anterior se quedaba pintada dentro de un marco que ya no era
 * el suyo y se veía cortada.
 */

/* El reparto de cada fila, en el orden del diseño. La tercera va más
   alta: son dos fotos grandes que cierran el bloque. */
const FILAS = [
  { pesos: [489, 286, 493] },
  { pesos: [489, 489, 286] },
  { pesos: [722, 562], alta: true },
];

const POR_BLOQUE = FILAS.reduce((n, fila) => n + fila.pesos.length, 0);

/*
  Cuánto del ancho de la ventana ocupa la celda más grande del mosaico.

  El contenido mide `min(1236px, 67.6vw)` y la pieza más ancha se lleva
  el 55% de eso: 37vw, con tope en 680. Decirlo es lo que hace que Next
  sirva el tamaño justo; con un `sizes` de más, bajaba fotos de 1920 px
  para celdas de 680.
*/
const MEDIDA_PIEZA = "(max-width: 60rem) 50vw, min(37vw, 680px)";

/* Lo mismo para la foto ampliada. Va acá porque la piden dos lugares: la
   que se está viendo y las dos que se bajan calladas para después. Tienen
   que pedir la misma medida, o el navegador baja dos archivos distintos y
   la precarga no sirve de nada. */
const MEDIDA_LUPA = "(max-width: 60rem) 94vw, min(90vw, 1280px)";

/** Parte la lista en bloques de ocho, y cada bloque en sus tres filas. */
function enBloques(fotos) {
  const bloques = [];
  for (let i = 0; i < fotos.length; i += POR_BLOQUE) {
    const tanda = fotos.slice(i, i + POR_BLOQUE);
    let desde = 0;
    bloques.push(
      FILAS.map((fila) => {
        const piezas = fila.pesos
          .map((peso, j) => {
            const foto = tanda[desde + j];
            return foto ? { foto, peso, indice: i + desde + j } : null;
          })
          .filter(Boolean);
        desde += fila.pesos.length;
        return { ...fila, piezas };
      }).filter((fila) => fila.piezas.length > 0),
    );
  }
  return bloques;
}

export default function MosaicoGaleria({ fotos }) {
  const bloques = enBloques(fotos);
  const [visibles, setVisibles] = useState(1);
  const [bajando, setBajando] = useState(0);
  const [abierta, setAbierta] = useState(null);
  /* Cuál foto tiene los píxeles en pantalla. Al pasar de una a otra el
     navegador sigue mostrando la anterior hasta que la nueva termina de
     bajar, así que el marco se guía por ésta y no por la pedida. */
  const [pintada, setPintada] = useState(null);
  const boton = useRef(null);

  const quedan = bloques.length - visibles;

  /* Mientras el botón se vea, el bloque que sigue se va bajando. No se
     dispara antes: si nadie llega hasta abajo, nadie paga esas fotos. */
  useEffect(() => {
    const nodo = boton.current;
    if (!nodo || quedan <= 0) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) setBajando(visibles + 1);
      },
      { rootMargin: "300px" },
    );
    observador.observe(nodo);
    return () => observador.disconnect();
  }, [quedan, visibles]);

  const abrir = useCallback(
    (indice) => {
      setPintada(fotos[indice]);
      setAbierta(indice);
    },
    [fotos],
  );

  const cerrar = useCallback(() => {
    setAbierta(null);
    setPintada(null);
  }, []);

  const mover = useCallback(
    (paso) =>
      setAbierta((i) =>
        i === null ? i : (i + paso + fotos.length) % fotos.length,
      ),
    [fotos.length],
  );

  /* Flechas y Escape mientras la foto está abierta. */
  useEffect(() => {
    if (abierta === null) return;
    const alTeclear = (evento) => {
      if (evento.key === "Escape") cerrar();
      if (evento.key === "ArrowLeft") mover(-1);
      if (evento.key === "ArrowRight") mover(1);
    };
    window.addEventListener("keydown", alTeclear);
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", alTeclear);
      document.body.style.overflow = overflowPrevio;
    };
  }, [abierta, cerrar, mover]);

  const foto = abierta === null ? null : fotos[abierta];
  /* La que se está viendo, que no siempre es la pedida. */
  const enPantalla = pintada ?? foto;
  const esperando = Boolean(foto) && enPantalla !== foto;

  return (
    <>
      <div className={estilos.mosaico}>
        {bloques.slice(0, Math.max(visibles, bajando)).map((filas, b) => {
          /* Los que pasan de `visibles` ya están en el documento, con
             alto cero: sus fotos se bajan, pero no se ven ni empujan
             nada. Al apretar "ver más" solo pierden esa clase, así que
             las imágenes no se vuelven a montar y aparecen de una. */
          const precargando = b >= visibles;
          return (
            <div
              key={b}
              className={`${
                b === 0 || precargando ? "" : estilos.sumado
              } ${precargando ? estilos.bajando : ""}`}
              aria-hidden={precargando || undefined}
            >
              {filas.map((fila, f) => (
                <div
                  key={f}
                  className={`${estilos.fila} ${fila.alta ? estilos.alta : ""}`}
                >
                  {fila.piezas.map(({ foto, peso, indice }) => (
                    <button
                      key={foto.src}
                      type="button"
                      className={estilos.pieza}
                      style={{ "--reparto": peso }}
                      aria-label={`Ampliar ${foto.titulo}`}
                      tabIndex={precargando ? -1 : undefined}
                      onClick={() => abrir(indice)}
                    >
                      {/* La pieza recorta, así que la foto va a llenarla:
                        `fill` y `cover`. El `sizes` cuenta cuánto del
                        ancho ocupa la celda más grande del mosaico. */}
                      <Image
                        src={foto.src}
                        alt={foto.alt}
                        fill
                        sizes={MEDIDA_PIEZA}
                        quality={85}
                        placeholder={foto.borrosa ? "blur" : "empty"}
                        blurDataURL={foto.borrosa}
                        loading={precargando ? "eager" : "lazy"}
                      />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {quedan > 0 && (
        <button
          ref={boton}
          type="button"
          className={estilos.verMas}
          onClick={() => setVisibles((v) => v + 1)}
        >
          ver más
        </button>
      )}

      {foto && (
        <div
          className={estilos.lupa}
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          onClick={(evento) => {
            if (evento.target === evento.currentTarget) cerrar();
          }}
        >
          {/* La proporción de la foto que se está viendo: la necesita el
              CSS para que el marco calce justo, sin franjas ni recortes. */}
          <div
            className={`${estilos.marco} ${esperando ? estilos.esperando : ""}`}
            style={{ "--proporcion": enPantalla.ancho / enPantalla.alto }}
          >
            <Image
              src={foto.src}
              alt={foto.alt}
              width={foto.ancho}
              height={foto.alto}
              sizes={MEDIDA_LUPA}
              quality={92}
              onLoad={() => setPintada(foto)}
            />
          </div>

          {/* Las dos vecinas, bajándose en silencio: para cuando aprieten
              la flecha ya están. Van en una caja sin alto, no en
              `display: none`, que no bajaría nada. */}
          <div className={estilos.alVuelo} aria-hidden="true">
            {[-1, 1].map((paso) => {
              const vecina =
                fotos[(abierta + paso + fotos.length) % fotos.length];
              return (
                <Image
                  key={paso}
                  src={vecina.src}
                  alt=""
                  width={vecina.ancho}
                  height={vecina.alto}
                  sizes={MEDIDA_LUPA}
                  quality={92}
                  loading="eager"
                />
              );
            })}
          </div>

          <button
            type="button"
            className={estilos.cerrar}
            onClick={cerrar}
            aria-label="Cerrar"
            autoFocus
          >
            ✕
          </button>
          <button
            type="button"
            className={estilos.anterior}
            onClick={() => mover(-1)}
            aria-label="Foto anterior"
          >
            ←
          </button>
          <button
            type="button"
            className={estilos.siguiente}
            onClick={() => mover(1)}
            aria-label="Foto siguiente"
          >
            →
          </button>
          <span className={estilos.cuenta}>
            {abierta + 1} / {fotos.length}
          </span>
        </div>
      )}
    </>
  );
}
