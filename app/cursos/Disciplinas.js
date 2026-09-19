"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Figura from "@/components/ui/Figura";
import Reveal from "@/components/ui/Reveal";
import { useVisor } from "@/components/media/Visor";
import { IconoFlecha } from "@/components/ui/Iconos";
import { disciplinas } from "@/content/imagenes";
import estilos from "./Disciplinas.module.css";

/*
  Las disciplinas, en una tira que se arrastra.

  Antes esto era un anillo en tres dimensiones. Se cambió: con la franja
  oscura y varias fotos de fondo negro, el arco dejaba mucho aire vacío a
  los costados y las de los extremos, giradas, se leían achatadas. La tira
  derecha ocupa todo el ancho de la sección y muestra las fotos de frente,
  que en un sitio de fotografía importa más que el efecto.

  La vuelta es infinita: la tira repite las seis fotos varias veces, y
  cuando el recorrido llega a una vuelta entera se la corre un período
  completo hacia atrás. Como el patrón se repite, queda dibujada
  exactamente igual y nadie ve el salto; es lo que evita tener que
  devolverla al principio a la vista de todos.
*/

/* Cuántas veces se repiten las seis fotos. Cinco tandas dan de sobra para
   llenar la pantalla a los dos lados del recorrido, incluso en mitad de
   un arrastre largo. */
const TANDAS = 5;

/* Dónde arranca la tanda del medio: es la que se muestra, con dos tandas
   de reserva a cada lado. */
const BASE = disciplinas.length * Math.floor(TANDAS / 2);

const lugares = Array.from(
  { length: disciplinas.length * TANDAS },
  (_, i) => i % disciplinas.length
);

/** Ancho de cada foto y hueco entre una y otra, según la pantalla. */
function medidas(anchoVentana) {
  /* En celular la foto ocupa la mitad de la pantalla, así la siguiente
     asoma por el borde y se entiende que la tira sigue. */
  const ancho = Math.max(160, Math.min(anchoVentana * 0.5, 300));
  return { ancho, hueco: Math.round(ancho * 0.05) };
}

/**
 * Cuánto se achica una foto que está a `lejos` lugares del centro.
 *
 * La caída es hiperbólica y no una resta pareja: con una resta, la
 * segunda foto queda demasiado chica y la tercera desaparece. Así cada
 * una se achica menos que la anterior y la tira se lee hasta el borde.
 */
function escalaA(lejos) {
  return 1 / (1 + 0.42 * lejos);
}

/* Hasta dónde se muestran. Más allá se van apagando: la sexta asomando
   por el borde estorba a las flechas y no aporta nada. */
const VISIBLES = 2;

/**
 * Dónde cae el centro de cada foto, contado desde el centro de la tira.
 *
 * No alcanza con darle a cada una un casillero del mismo ancho: al
 * achicarse se despegan, y los huecos crecen justo donde las fotos son
 * más chicas. Entonces la distancia entre una y la siguiente se arma
 * sumando media foto de cada una —ya achicadas— más el hueco, que es como
 * se acomodan las cosas apoyadas una al lado de la otra.
 *
 * Entre dos lugares enteros se interpola derecho: es lo que hace que
 * durante el arrastre las fotos se acomoden a medida que se corren.
 */
function anclas(ancho, hueco) {
  const puntos = [0];
  for (let i = 1; i <= VISIBLES + 2; i++) {
    puntos[i] =
      puntos[i - 1] + (ancho / 2) * (escalaA(i - 1) + escalaA(i)) + hueco;
  }
  return puntos;
}

function posicionDe(distancia, puntos) {
  const lejos = Math.min(Math.abs(distancia), puntos.length - 1.001);
  const entero = Math.floor(lejos);
  const resto = lejos - entero;
  const tramo = puntos[entero + 1] - puntos[entero];
  return Math.sign(distancia) * (puntos[entero] + resto * tramo);
}

export default function Disciplinas() {
  const { fotos, abrir, visor } = useVisor(disciplinas.map((d) => d.clave));

  /* Cuántas fotos corrió la tira. Se mantiene dentro de una vuelta: ver
     el salto invisible más abajo. */
  const [giro, setGiro] = useState(0);

  /* Lo que la tira se corrió con la mano y todavía no se soltó, medido en
     fotos y con decimales: 0.4 es a mitad de camino de la siguiente. Es
     lo que hace que acompañe al mouse en vez de saltar de a una foto. */
  const [corrido, setCorrido] = useState(0);
  const [arrastrando, setArrastrando] = useState(false);

  /* Para el salto invisible: un cuadro sin transición. */
  const [sinTransicion, setSinTransicion] = useState(false);

  const [{ ancho, hueco }, setMedidas] = useState({ ancho: 300, hueco: 15 });
  const arrastre = useRef(null);
  const rielRef = useRef(null);

  /* El ancho del casillero de cada foto. Las fotos después se corren
     dentro del suyo para quedar pegadas entre sí; el casillero solo
     ordena. */
  const paso = ancho + hueco;

  /* Dónde cae cada foto según a cuántos lugares está del centro. */
  const puntos = anclas(ancho, hueco);

  /* Cuánto hay que arrastrar para pasar de una foto a la otra: lo que hay
     entre el centro y su vecina. Así la tira va a la par de la mano, ni
     adelantada ni quedándose atrás. */
  const pasoEnPixeles = puntos[1];

  /* Hasta dónde llega la última foto que se ve. Se lo pasamos al CSS para
     que las flechas se apoyen ahí: es el mismo número que las ubica, y no
     una copia escrita a mano que se desactualiza sola. */
  const bordeTira = puntos[VISIBLES] + (escalaA(VISIBLES) * ancho) / 2;

  const posicion = giro + corrido;

  /* Cuál de las seis disciplinas quedó al frente. */
  const alCentro =
    ((Math.round(posicion) % disciplinas.length) + disciplinas.length) %
    disciplinas.length;

  const mover = useCallback((pasos) => setGiro((previo) => previo + pasos), []);

  /* Ir a una disciplina puntual, por el camino más corto: de la última a
     la primera se avanza uno, no se retroceden cinco. */
  const irA = (indice) => {
    const vuelta = disciplinas.length;
    const bruta = (((indice - alCentro) % vuelta) + vuelta) % vuelta;
    mover(bruta > vuelta / 2 ? bruta - vuelta : bruta);
  };

  useEffect(() => {
    const recalcular = () => setMedidas(medidas(window.innerWidth));
    recalcular();
    window.addEventListener("resize", recalcular);
    return () => window.removeEventListener("resize", recalcular);
  }, []);

  /* El salto invisible: corre el recorrido vueltas enteras hasta dejarlo
     cerca de cero. Como el patrón se repite cada seis fotos, la tira
     queda dibujada igual que antes, y así nunca se aleja tanto del centro
     como para quedarse sin fotos de reserva a los costados. */
  const normalizar = (valor) =>
    valor - Math.round(valor / disciplinas.length) * disciplinas.length;

  /* Al terminar la animación, con un cuadro sin transición en el medio:
     si no, la tira haría a la vista el camino que acaba de hacer. */
  const alTerminar = (evento) => {
    /* Las fotos también animan lo suyo y su aviso sube hasta acá. */
    if (evento.target !== rielRef.current) return;
    if (Math.abs(giro) < disciplinas.length) return;
    setSinTransicion(true);
    setGiro(normalizar);
  };

  useEffect(() => {
    if (!sinTransicion) return;
    const cuadro = requestAnimationFrame(() => setSinTransicion(false));
    return () => cancelAnimationFrame(cuadro);
  }, [sinTransicion]);

  /* Las flechas del teclado mueven la tira solo cuando el foco está
     adentro. Un listener global le robaría las flechas al scroll de la
     página. */
  const alPresionar = (evento) => {
    if (evento.key !== "ArrowLeft" && evento.key !== "ArrowRight") return;
    evento.preventDefault();
    mover(evento.key === "ArrowRight" ? 1 : -1);
  };

  /* Arrastrar con el dedo o con el mouse: la tira acompaña a la mano
     mientras dura el gesto y al soltar encaja en la foto más cercana.

     El gesto no se borra al soltar: el clic llega después, y necesita
     saber si hubo arrastre para no tomarlo como un clic sobre la foto.
     Se reinicia al empezar el siguiente. */
  /* Dónde está dibujada la tira ahora mismo, contada en fotos. Durante
     una animación devuelve el punto exacto por el que va pasando, no el
     de llegada. */
  const posicionDibujada = () => {
    const nodo = rielRef.current;
    const dibujado = nodo && getComputedStyle(nodo).transform;
    if (!dibujado || dibujado === "none") return null;
    return -new DOMMatrixReadOnly(dibujado).m41 / paso - BASE;
  };

  const alEmpezarArrastre = (evento) => {
    /* Solo el botón principal del mouse. */
    if (evento.button !== 0) return;

    /* Dos cosas antes de empezar, las dos invisibles porque el arrastre
       apaga la transición en este mismo cuadro:

       Se toma la tira donde está dibujada y no donde iba a llegar, así
       agarrarla en movimiento la frena ahí, como cualquier cosa que se
       agarra, en vez de pegar un salto hasta el final del camino.

       Y se normaliza el recorrido. Hace falta acá porque apagar la
       transición cancela el aviso de que terminó, que es el que
       normalmente dispara el salto invisible: sin esto, a fuerza de
       tirones encadenados el recorrido se alejaba sin volver nunca. */
    setGiro((previo) => normalizar(posicionDibujada() ?? previo));

    arrastre.current = {
      x: evento.clientX,
      corrido: 0,
      movido: false,
      /* Para el envión: cuánto se venía moviendo justo antes de soltar. */
      velocidad: 0,
      ultimoCorrido: 0,
      /* El reloj propio del navegador y no la marca del evento: los
         eventos sintéticos —los de una prueba automatizada, por caso—
         pueden traerla en cero, y ahí el envión se calcularía dividiendo
         por un rato nulo. */
      ultimoTiempo: performance.now(),
    };
    setArrastrando(true);
  };

  /* El seguimiento va en la ventana y no en la sección: si fuera acá, el
     gesto se cortaría apenas el mouse se saliera de la tira, que es
     justamente lo que pasa cuando se arrastra con ganas.

     No se usa setPointerCapture, que sería lo natural para eso, porque
     redirige también el clic posterior: con la captura puesta el clic
     deja de llegarle a la foto y no se podría ampliar ninguna. */
  useEffect(() => {
    if (!arrastrando) return;

    const seguir = (evento) => {
      const gesto = arrastre.current;
      if (!gesto) return;

      /* Las fotos van para donde va la mano, así que el recorrido corre
         al revés del gesto. */
      const hasta = -(evento.clientX - gesto.x) / pasoEnPixeles;

      const ahora = performance.now();
      const rato = ahora - gesto.ultimoTiempo;
      if (rato > 0) {
        const cruda = (hasta - gesto.ultimoCorrido) / rato;
        /* Promediada con la anterior: una sola lectura entre dos cuadros
           es demasiado nerviosa para decidir el envión. */
        gesto.velocidad = gesto.velocidad * 0.6 + cruda * 0.4;
        gesto.ultimoCorrido = hasta;
        gesto.ultimoTiempo = ahora;
      }

      gesto.corrido = hasta;
      /* Un umbral corto: alcanza para no confundir el temblor de un clic
         con un gesto, sin que se sienta trabado al empezar. */
      if (Math.abs(hasta) * pasoEnPixeles > 6) gesto.movido = true;

      setCorrido(hasta);
    };

    const soltar = () => {
      const gesto = arrastre.current;
      setArrastrando(false);
      setCorrido(0);
      if (!gesto) return;

      /* El envión: se proyecta dónde estaría la tira si siguiera un
         pestañeo más. Sin esto, un gesto corto y rápido no llega a la
         mitad del camino y la tira vuelve al lugar de donde salió, que se
         siente como si el sitio no hubiera registrado el gesto. */
      const envion = Math.max(-3, Math.min(3, gesto.velocidad * 120));
      setGiro((previo) => Math.round(previo + gesto.corrido + envion));
    };

    window.addEventListener("pointermove", seguir);
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);
    return () => {
      window.removeEventListener("pointermove", seguir);
      window.removeEventListener("pointerup", soltar);
      window.removeEventListener("pointercancel", soltar);
    };
  }, [arrastrando, pasoEnPixeles]);

  return (
    <Reveal
      className={estilos.bloque}
      /* Las medidas viven acá arriba y no en la escena porque las flechas,
         que quedan por fuera, las necesitan para centrarse sobre las
         fotos. */
      style={{
        "--ancho-foto": `${ancho}px`,
        "--hueco": `${hueco}px`,
        "--borde-tira": `${Math.round(bordeTira)}px`,
      }}
    >
      <div
        className={estilos.escena}
        data-arrastrando={arrastrando || undefined}
        onKeyDown={alPresionar}
        onPointerDown={alEmpezarArrastre}
        onDragStart={(evento) => evento.preventDefault()}
        role="group"
        aria-roledescription="carrusel"
        aria-label="Disciplinas que se practican en la escuela"
      >
        <ul
          className={estilos.riel}
          ref={rielRef}
          style={{
            transform: `translate3d(${-(BASE + posicion) * paso}px, 0, 0)`,
            /* Mientras dura el gesto no hay transición: la tira tiene que
               estar donde está la mano, no yendo hacia ahí. Vuelve al
               soltar, y es la que la lleva hasta la foto que le toca. */
            transition: arrastrando || sinTransicion ? "none" : undefined,
          }}
          onTransitionEnd={alTerminar}
        >
          {lugares.map((indice, lugar) => {
            const disciplina = disciplinas[indice];

            /* A cuántos lugares del centro está esta foto. Con decimales
               mientras dura el arrastre, así que se achica y se apaga a
               medida que se corre, y no de golpe al soltar. */
            const distancia = lugar - (BASE + posicion);
            const lejos = Math.abs(distancia);
            const escala = escalaA(lejos);
            const alFrente = lejos < 0.5;

            /* El casillero la dejó a `distancia * paso` del centro; esto
               la corre hasta donde va de verdad, pegada a su vecina. */
            const corrimiento = posicionDe(distancia, puntos) - distancia * paso;

            /* Se apagan pasado el anteúltimo lugar, para dejarles los
               costados libres a las flechas. */
            const opacidad = Math.max(0, Math.min(1, VISIBLES + 1 - lejos));

            /* Solo las que se ven enteras reciben el clic. Una foto en
               cero de opacidad sigue estando ahí: sin esto, errarle a una
               flecha abre la foto invisible que quedó debajo.

               Por lo mismo salen del recorrido con Tab y del lector de
               pantalla, que si no anunciaría cinco veces cada disciplina:
               una por cada tanda repetida de la tira. */
            const activa = opacidad > 0.99;

            return (
              <li
                key={lugar}
                className={estilos.pieza}
                style={{
                  transform: `translateX(${Math.round(corrimiento)}px)`,
                  opacity: opacidad,
                  pointerEvents: activa ? undefined : "none",
                  /* La más cercana al centro, siempre encima. */
                  zIndex: Math.round(100 - lejos * 10),
                }}
                data-frente={alFrente || undefined}
                aria-hidden={activa ? undefined : true}
              >
                {/* El hueco mide siempre lo que la foto más grande, y la
                    foto se achica adentro. Así los nombres quedan todos a
                    la misma altura en vez de subir con su foto. */}
                <div className={estilos.hueco}>
                  <button
                    type="button"
                    className={estilos.disparador}
                    style={{
                      transform: `scale(${escala.toFixed(3)})`,
                      /* Apagadas de a poco según se alejan del centro. Es
                         brillo y no color: las fotos no se desaturan. */
                      "--brillo": Math.max(0.55, 1 - 0.18 * lejos).toFixed(3),
                    }}
                    tabIndex={activa ? 0 : -1}
                    onClick={() => {
                      /* Si el clic fue el final de un arrastre, no cuenta. */
                      if (arrastre.current?.movido) return;
                      abrir(fotos[indice]);
                    }}
                    /* Con el teclado, la foto enfocada se viene al centro:
                       si no, el recorrido con Tab deja el foco en algo
                       chico y apagado contra el borde. Solo con el
                       teclado: con el mouse, el clic ya hace lo suyo y
                       mover la tira además sería de más. */
                    onFocus={(evento) => {
                      if (!evento.target.matches(":focus-visible")) return;
                      const pasos = Math.round(distancia);
                      if (pasos) mover(pasos);
                    }}
                    aria-label={`Ampliar: ${disciplina.alt}`}
                  >
                    <Figura
                      clave={disciplina.clave}
                      zoom
                      radio="normal"
                      className={estilos.figura}
                      /* El ancho al que se DIBUJA la foto, que no es el
                         del hueco: las seis son cuadradas y el hueco es
                         4:5, así que al recortar, la imagen se agranda
                         hasta taparlo y termina midiendo lo que mide el
                         alto. */
                      sizes="(max-width: 48rem) 63vw, 380px"
                    />
                  </button>
                </div>

                <p className={estilos.nombre}>{disciplina.etiqueta}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className={estilos.barra}>
        <button
          type="button"
          className={`${estilos.flecha} ${estilos.flechaIzquierda}`}
          onClick={() => mover(-1)}
          aria-label="Ver las disciplinas anteriores"
        >
          <IconoFlecha aria-hidden="true" />
        </button>

        {/* Los puntos dicen cuántas disciplinas hay y en cuál se está
            parado, que con la vuelta infinita no se deduce de ninguna
            otra cosa. Son los mismos que ya recorren las fotos de las
            formaciones, más arriba en esta misma página. */}
        <div className={estilos.puntos}>
          {disciplinas.map((disciplina, indice) => (
            <button
              key={disciplina.etiqueta}
              type="button"
              className={`${estilos.punto} ${
                indice === alCentro ? estilos.puntoActivo : ""
              }`}
              onClick={() => irA(indice)}
              aria-label={`Ver ${disciplina.etiqueta}`}
              aria-current={indice === alCentro ? "true" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          className={`${estilos.flecha} ${estilos.flechaDerecha}`}
          onClick={() => mover(1)}
          aria-label="Ver las disciplinas siguientes"
        >
          <IconoFlecha aria-hidden="true" />
        </button>
      </div>

      {visor}
    </Reveal>
  );
}
