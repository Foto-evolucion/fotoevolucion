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
 * de una a otra y el número de cuál se está mirando. Pasar de una a otra
 * no hace esperar nunca: las dos vecinas se van bajando mientras se mira
 * una, y debajo de la grande va la del mosaico —que ya está bajada—
 * estirada, así que siempre hay algo que mirar y lo que se ve es la foto
 * que corresponde. La grande aparece encima cuando termina de llegar.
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

/*
  La medida de la foto ampliada, que depende de la foto.

  El marco mide `min(90vw, 1280px, 86vh * proporción)`: el alto de la
  pantalla manda en casi todas, y en una vertical el marco termina siendo
  la mitad de ancho que en una apaisada. Decirle eso al navegador es lo
  que lo hace bajar el archivo justo: para una vertical pedía 1920 px de
  ancho cuando en pantalla ocupa 511.

  Las dos vecinas que se precargan usan esta misma función, o pedirían un
  archivo distinto del que después pide la lupa y la precarga no serviría
  de nada.
*/
function medidaLupa(foto) {
  const p = Math.round((foto.ancho / foto.alto) * 1000) / 1000;
  return (
    `(max-width: 60rem) min(94vw, calc(76vh * ${p})), ` +
    `min(90vw, 1280px, calc(86vh * ${p}))`
  );
}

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
  /* Cuál foto grande terminó de bajar. Hasta que no es la pedida, la
     grande se mantiene transparente: el navegador sigue pintando ahí la
     anterior, y si se la dejaba ver quedaba encogida dentro de un marco
     que ya no era el suyo. Debajo se ve la previa, que sí es la que
     corresponde. */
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

  /*
    Deslizar con el dedo para pasar de una foto a otra, que es el gesto
    que ya espera cualquiera que mire fotos en un teléfono.

    Se mide de punta a punta y no sobre la marcha: alcanza para saber a
    dónde fue el dedo y evita trabajar en cada cuadro del movimiento.

    Tres cosas lo descartan: un recorrido corto, que es un toque mal
    apoyado; uno más vertical que horizontal, que es alguien tratando
    de arrastrar la página; y uno con más de un dedo, que es un pellizco
    para agrandar.
  */
  const dedo = useRef(null);

  const alApoyar = (evento) => {
    if (evento.touches.length !== 1) {
      dedo.current = null;
      return;
    }
    const punto = evento.touches[0];
    dedo.current = { x: punto.clientX, y: punto.clientY };
  };

  const alLevantar = (evento) => {
    const inicio = dedo.current;
    dedo.current = null;
    if (!inicio) return;
    const punto = evento.changedTouches[0];
    const anduvo = punto.clientX - inicio.x;
    const desvio = Math.abs(punto.clientY - inicio.y);
    if (Math.abs(anduvo) < 45 || Math.abs(anduvo) < desvio * 1.5) return;
    /* Hacia la izquierda es la siguiente: la foto se va para ese lado. */
    mover(anduvo < 0 ? 1 : -1);
  };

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
  /* Si la grande que está pintada es la que se pidió, se la deja ver. */
  const nitida = Boolean(foto) && pintada === foto;

  /* Cuántas fotos pidió ya el mosaico. De ésas, la versión chica está en
     la caché y sirve de base gratis mientras baja la grande; de las otras
     habría que bajarla, y pesa casi lo mismo que la grande, así que no
     vale la pena: ahí va el borroneado de doce píxeles. */
  const yaPedidas = Math.max(visibles, bajando) * POR_BLOQUE;
  const hayChica = abierta !== null && abierta < yaPedidas;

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
              className={`${estilos.bloque} ${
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
          onTouchStart={alApoyar}
          onTouchEnd={alLevantar}
        >
          {/* La proporción de la foto abierta: la necesita el CSS para
              que el marco calce justo, sin franjas ni recortes. */}
          <div
            className={estilos.marco}
            style={{ "--proporcion": foto.ancho / foto.alto }}
          >
            {/* La base que se ve mientras baja la grande: la del mosaico
                si ya está en la caché —aparece en el acto y sin pedir
                nada—, y si no, el borroneado de doce píxeles, que viaja
                dentro de la página. En los dos casos el marco nunca
                queda vacío y lo que se ve es la foto que corresponde. */}
            {hayChica ? (
              <Image
                className={estilos.previa}
                src={foto.src}
                alt=""
                fill
                sizes={MEDIDA_PIEZA}
                quality={85}
                placeholder={foto.borrosa ? "blur" : "empty"}
                blurDataURL={foto.borrosa}
              />
            ) : (
              <div
                className={estilos.previa}
                style={
                  foto.borrosa
                    ? { backgroundImage: `url(${foto.borrosa})` }
                    : undefined
                }
              />
            )}
            <Image
              className={`${estilos.plena} ${nitida ? estilos.nitida : ""}`}
              src={foto.src}
              alt={foto.alt}
              width={foto.ancho}
              height={foto.alto}
              sizes={medidaLupa(foto)}
              quality={92}
              fetchPriority="high"
              onLoad={() => setPintada(foto)}
            />
          </div>

          {/* Las dos vecinas, bajándose en silencio: para cuando aprieten
              la flecha ya están. Van en una caja sin alto, no en
              `display: none`, que no bajaría nada, y en prioridad baja,
              para no robarle ancho de banda a la que se está mirando. */}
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
                  sizes={medidaLupa(vecina)}
                  quality={92}
                  loading="eager"
                  fetchPriority="low"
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
          {/* Las dos flechas y el contador, juntos.
              En pantallas grandes el envoltorio no existe para el
              dibujo —`display: contents`— y cada uno se sienta donde lo
              manda el diseño: las flechas contra los bordes y el
              contador abajo del todo. En un teléfono no hay lugar a los
              costados, así que el envoltorio se vuelve una barra que
              cuelga de la foto. */}
          <div className={estilos.mandos}>
            <button
              type="button"
              className={estilos.anterior}
              onClick={() => mover(-1)}
              aria-label="Foto anterior"
            >
              ←
            </button>
            <span className={estilos.cuenta}>
              {abierta + 1} / {fotos.length}
            </span>
            <button
              type="button"
              className={estilos.siguiente}
              onClick={() => mover(1)}
              aria-label="Foto siguiente"
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
