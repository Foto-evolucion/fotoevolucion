"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import IconoBeneficio from "@/components/ui/IconoBeneficio";
import estilos from "./RuedaBeneficios.module.css";

/**
 * Los beneficios, en una rueda que gira con el scroll.
 *
 * Cómo funciona: la sección mide varias pantallas de alto y adentro hay
 * un bloque pegajoso que ocupa una. Mientras la sección pasa, se calcula
 * cuánto avanzó y ese avance hace girar la rueda: los beneficios suben
 * por un arco, el que queda a la altura del centro se agranda y el panel
 * de la derecha cuenta de qué se trata. Al final la rueda se va hacia
 * arriba y en su lugar entran las opiniones.
 *
 * Nada de esto pasa en pantallas angostas ni si la persona pidió menos
 * movimiento: ahí los beneficios son una lista de botones con el mismo
 * panel al lado, que es más corta de recorrer y no secuestra el scroll.
 *
 * Las medidas están tomadas del diseño sobre un lienzo de 1920×683, y
 * por eso las cuentas de abajo usan esos números tal cual.
 */

/* Centro de la rueda y los dos radios: el del arco con sus puntos, y el
   de los íconos, que van un poco más afuera. */
const LIENZO = { ancho: 1920, alto: 683 };
const CENTRO = { x: 1229, y: 344 };
const RADIO_ARCO = 436;
const RADIO_ICONOS = 504;

/* Cuántos grados separan a un beneficio del siguiente sobre el arco. */
const PASO_GRADOS = 15.5;

/* El avance total: cinco posiciones (0 a 4) y una sexta de más, que es
   la que usa la salida de la rueda y la entrada de las opiniones. */
const TRAMOS = 5;

/* De la vuelta entera de la sección, el último 5% no mueve la rueda:
   deja un respiro antes de que se despegue. */
const RECORRIDO_UTIL = 0.95;

const GRADO = Math.PI / 180;

/* Cuánto del último tramo ocupa cada movimiento.

   La maqueta encadena los dos —la rueda se va del todo y recién ahí
   empiezan a entrar las opiniones—, y eso deja varios cientos de
   píxeles de scroll con la pantalla vacía en el medio. Acá se pisan:
   para cuando la rueda va por la mitad de su salida, las opiniones ya
   subieron un tercio, así que siempre hay algo a la vista.

   Y las opiniones terminan de entrar al 75% y no al final: si no,
   quedan completas recién en el último píxel del recorrido y en la
   práctica se las ve siempre a medio camino, cortadas por abajo. */
const SALIDA_RUEDA = 0.6;
const ENTRADA_OPINIONES = { desde: 0.15, hasta: 0.75 };

/** Qué tan visible está un beneficio según cuánto se alejó del centro. */
function opacidadSegunAngulo(grados) {
  const d = Math.abs(grados);
  if (d <= 22) return 1;
  return Math.max(0, 1 - (d - 22) / 24);
}

/** Suaviza un 0→1 para que arranque y frene despacio. */
function suave(x) {
  const v = Math.min(1, Math.max(0, x));
  return v * v * (3 - 2 * v);
}

export default function RuedaBeneficios({ items, fondos, children }) {
  const seccionRef = useRef(null);
  const ruedaRef = useRef(null);
  const opinionesRef = useRef(null);

  /* Dos valores: al que se quiere llegar y en el que se está. El segundo
     persigue al primero cuadro a cuadro, y eso es lo que hace que la
     rueda se sienta pesada en vez de pegada al scroll. */
  const destino = useRef(0);
  const actual = useRef(0);
  const cuadro = useRef(0);

  /* El elegido vive en React porque de él dependen clases y textos; las
     posiciones, que cambian en cada cuadro, se escriben directo sobre el
     DOM para no rerenderizar sesenta veces por segundo. */
  const [elegido, setElegido] = useState(0);

  const animado = () =>
    typeof window !== "undefined" &&
    matchMedia("(min-width: 961px) and (prefers-reduced-motion: no-preference)")
      .matches;

  /** Reparte posiciones, opacidades y tamaños para un avance dado. */
  const dibujar = useCallback(
    (t) => {
      const rueda = ruedaRef.current;
      if (!rueda) return;

      const centrado = Math.min(t, TRAMOS - 1);

      for (let k = 0; k < items.length; k++) {
        const grados = (k - centrado) * PASO_GRADOS;
        const cos = Math.cos(grados * GRADO);
        const sen = Math.sin(grados * GRADO);
        const o = opacidadSegunAngulo(grados);
        const arriba = `${((CENTRO.y + RADIO_ICONOS * sen) / (LIENZO.alto / 100)).toFixed(2)}%`;
        const clicable = o > 0.3 ? "auto" : "none";

        const icono = rueda.querySelector(`[data-icono="${k}"]`);
        if (icono) {
          icono.style.left = `${((CENTRO.x - RADIO_ICONOS * cos) / (LIENZO.ancho / 100)).toFixed(2)}%`;
          icono.style.top = arriba;
          icono.style.setProperty("--giro", `${(grados * 0.65).toFixed(1)}deg`);
          icono.style.setProperty("--escala", (0.7 + 0.3 * o).toFixed(2));
          /* Sin redondear, como en el diseño: es el único de los tres
             valores de la vuelta que va con todos sus decimales. */
          icono.style.opacity = o;
          icono.style.pointerEvents = clicable;
        }

        const etiqueta = rueda.querySelector(`[data-etiqueta="${k}"]`);
        if (etiqueta) {
          etiqueta.style.top = arriba;
          etiqueta.style.opacity = o;
          etiqueta.style.pointerEvents = clicable;
        }

        const punto = rueda.querySelector(`[data-punto="${k}"]`);
        if (punto) {
          punto.setAttribute(
            "transform",
            `translate(${(CENTRO.x - RADIO_ARCO * cos).toFixed(1)} ${(
              CENTRO.y +
              RADIO_ARCO * sen
            ).toFixed(1)})`,
          );
          punto.style.opacity = o;
        }

        /* La foto de fondo del beneficio que está en el centro, que se
           apaga del todo cuando la rueda empieza a irse. */
        const fondo = rueda.parentElement?.querySelector(`[data-fondo="${k}"]`);
        if (fondo) {
          const cerca = Math.max(0, 1 - Math.abs(k - centrado));
          const yendose = Math.min(1, Math.max(0, t - (TRAMOS - 1)));
          fondo.style.opacity = (0.15 * cerca * (1 - yendose)).toFixed(3);
        }
      }

      setElegido(Math.round(centrado));
      acomodarSalida(t);
    },
    [items.length],
  );

  /** La rueda se retira hacia arriba y las opiniones suben a ocupar su
      lugar, con un tramo en común para que no quede un hueco. */
  const acomodarSalida = useCallback((t) => {
    const rueda = ruedaRef.current;
    const opiniones = opinionesRef.current;
    if (!rueda || !opiniones) return;

    if (!animado()) {
      rueda.style.transform = "";
      rueda.style.opacity = "";
      rueda.style.pointerEvents = "";
      opiniones.style.transform = "";
      opiniones.style.opacity = "";
      opiniones.style.pointerEvents = "";
      return;
    }

    const r = Math.min(1, Math.max(0, t - (TRAMOS - 1)));
    const saleRueda = suave(r / SALIDA_RUEDA);
    const entranOpiniones = suave(
      (r - ENTRADA_OPINIONES.desde) /
        (ENTRADA_OPINIONES.hasta - ENTRADA_OPINIONES.desde),
    );

    const alto = rueda.offsetHeight;

    /* Cuánto hay que bajar el bloque de opiniones para que quede justo
       debajo del borde. Como va centrado dentro de una caja del alto de
       la pantalla, su borde de abajo está a mitad de camino entre el
       centro y el final: de ahí la media suma. */
    const caja = opiniones.offsetHeight;
    const contenido = opiniones.firstElementChild?.offsetHeight ?? caja;
    const desdeAbajo = (caja + contenido) / 2 + 10;

    rueda.style.transform = `translateY(${(-0.12 * alto * saleRueda).toFixed(1)}px)`;
    rueda.style.opacity = (1 - saleRueda).toFixed(3);
    rueda.style.pointerEvents = saleRueda > 0.5 ? "none" : "";

    opiniones.style.transform = `translateY(${((1 - entranOpiniones) * desdeAbajo).toFixed(1)}px)`;
    opiniones.style.opacity = entranOpiniones.toFixed(3);
    opiniones.style.pointerEvents = entranOpiniones > 0.5 ? "auto" : "none";
  }, []);

  /* El perseguidor: se acerca al destino un 12% por cuadro y se detiene
     cuando la diferencia deja de notarse. */
  const perseguir = useCallback(() => {
    actual.current += (destino.current - actual.current) * 0.12;
    if (Math.abs(destino.current - actual.current) < 0.002) {
      actual.current = destino.current;
    }
    dibujar(actual.current);
    cuadro.current =
      actual.current === destino.current ? 0 : requestAnimationFrame(perseguir);
  }, [dibujar]);

  const arrancar = useCallback(() => {
    if (!cuadro.current) cuadro.current = requestAnimationFrame(perseguir);
  }, [perseguir]);

  useEffect(() => {
    const seccion = seccionRef.current;
    if (!seccion) return;

    const alScrollear = () => {
      if (!animado()) return;
      const recorrido = seccion.offsetHeight - window.innerHeight;
      const avance =
        recorrido > 0
          ? Math.min(
              1,
              Math.max(0, -seccion.getBoundingClientRect().top / recorrido),
            )
          : 0;
      destino.current = Math.min(1, avance / RECORRIDO_UTIL) * TRAMOS;
      arrancar();
    };

    const alRedimensionar = () => {
      alScrollear();
      dibujar(actual.current);
    };

    alScrollear();
    actual.current = destino.current;
    dibujar(actual.current);

    window.addEventListener("scroll", alScrollear, { passive: true });
    window.addEventListener("resize", alRedimensionar);
    return () => {
      window.removeEventListener("scroll", alScrollear);
      window.removeEventListener("resize", alRedimensionar);
      if (cuadro.current) cancelAnimationFrame(cuadro.current);
      cuadro.current = 0;
    };
  }, [arrancar, dibujar]);

  /** Ir a un beneficio: en la versión animada se scrollea hasta su tramo,
      para que la rueda llegue girando y no de un salto. */
  const ir = (k) => {
    const seccion = seccionRef.current;
    if (animado() && seccion) {
      const recorrido = seccion.offsetHeight - window.innerHeight;
      const arriba = seccion.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: arriba + (k / TRAMOS) * RECORRIDO_UTIL * recorrido,
        behavior: "smooth",
      });
      return;
    }
    destino.current = k;
    arrancar();
  };

  /*
    Las fotos de fondo existen solo con la rueda, que aparece a partir de
    961 px. Antes se dibujaban siempre: el CSS las tiene en
    `display: none` en pantallas angostas, pero el navegador baja igual
    cualquier <img> que esté en el documento, lo vea o no. Eran 370 KB
    que en un teléfono no se usan nunca.

    Son decorativas —`aria-hidden`, sin texto alternativo—, así que no
    estar en el HTML inicial no le quita nada a nadie.
  */
  const [conRueda, setConRueda] = useState(false);
  useEffect(() => {
    const consulta = window.matchMedia("(min-width: 60.0625rem)");
    const mirar = () => setConRueda(consulta.matches);
    mirar();
    consulta.addEventListener("change", mirar);
    return () => consulta.removeEventListener("change", mirar);
  }, []);

  const actualItem = items[Math.min(elegido, items.length - 1)];

  return (
    <section className={estilos.seccion} ref={seccionRef} id="beneficios">
      <div className={estilos.fijo}>
        <div className={estilos.fondos} aria-hidden="true">
          {conRueda &&
            items.map((item, k) => {
              const foto = fondos[item.fondo];
              if (!foto?.src) return null;
              return (
                /* Con `width` y `height`, y no con `fill`: la hoja de
                   estilos coloca estas fotos a mano —la mitad izquierda,
                   desvanecidas hacia la derecha— y `fill` escribe su
                   propio posicionado en línea, que le ganaría. */
                <Image
                  key={item.titulo}
                  data-fondo={k}
                  src={foto.src}
                  alt=""
                  width={foto.ancho}
                  height={foto.alto}
                  sizes="56vw"
                />
              );
            })}
        </div>

        {/* ---------- La rueda, solo en pantallas anchas ---------- */}
        <div
          className={estilos.rueda}
          ref={ruedaRef}
          role="group"
          aria-label="Beneficios de la escuela"
        >
          {items.map((item, k) => (
            <button
              key={item.titulo}
              type="button"
              data-etiqueta={k}
              className={`${estilos.etiqueta} ${k === elegido ? estilos.elegida : ""}`}
              onClick={() => ir(k)}
            >
              {item.titulo}
            </button>
          ))}

          <svg
            viewBox={`0 0 ${LIENZO.ancho} ${LIENZO.alto}`}
            aria-hidden="true"
          >
            {/* El arco pasa por el centro de la rueda. Va de punta a
                punta del lienzo para que no se vea dónde empieza. */}
            <path
              className={estilos.arco}
              d={`M961 0A${RADIO_ARCO} ${RADIO_ARCO} 0 0 0 961 688`}
            />
            {items.map((item, k) => (
              <g
                key={item.titulo}
                data-punto={k}
                className={`${estilos.punto} ${k === elegido ? estilos.puntoElegido : ""}`}
              >
                <circle r="5" />
                <rect x="-18" y="-6" width="36" height="12" rx="6" />
              </g>
            ))}
          </svg>

          {items.map((item, k) => (
            <button
              key={item.titulo}
              type="button"
              data-icono={k}
              className={`${estilos.ficha} ${k === elegido ? estilos.fichaElegida : ""}`}
              aria-label={item.titulo}
              onClick={() => ir(k)}
            >
              <IconoBeneficio nombre={item.icono} className={estilos.dibujo} />
            </button>
          ))}

          <div className={estilos.panel} role="status" aria-live="polite">
            <span className={estilos.aro} aria-hidden="true" />
            <IconoBeneficio
              nombre={actualItem.icono}
              className={estilos.iconoGrande}
            />
            <div className={estilos.texto}>
              <small>{actualItem.nota}</small>
              <h2>{actualItem.titulo}</h2>
              <p>{actualItem.texto}</p>
            </div>
          </div>
        </div>

        {/* ---------- Las opiniones, que entran cuando la rueda se va ---------- */}
        <div className={estilos.opiniones} ref={opinionesRef}>
          {children}
        </div>
      </div>

      {/* ---------- La versión de siempre, para pantallas angostas ---------- */}
      <div className={`contenedor ${estilos.lista}`}>
        <ul role="tablist" aria-label="Beneficios de la escuela">
          {items.map((item, k) => (
            <li key={item.titulo}>
              <button
                type="button"
                role="tab"
                aria-selected={k === elegido}
                onClick={() => setElegido(k)}
              >
                {item.titulo}
              </button>
            </li>
          ))}
        </ul>

        <div className={estilos.panelLista} role="tabpanel">
          <small>{actualItem.nota}</small>
          <h2>{actualItem.titulo}</h2>
          <p>{actualItem.texto}</p>
        </div>
      </div>
    </section>
  );
}
