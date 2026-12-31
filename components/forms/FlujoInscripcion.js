"use client";

import { useEffect, useRef, useState } from "react";
import { esquemaInscripcion, erroresPorCampo } from "@/lib/schemas";
import { linkWhatsApp, hayWhatsApp } from "@/lib/whatsapp";
import Campo from "./Campo";
import { IconoWhatsApp, IconoFlecha } from "@/components/ui/Iconos";
import estilos from "./FlujoInscripcion.module.css";

/**
 * Flujo de inscripción en dos pasos.
 *
 *   1. Leer los Términos y Condiciones del curso y aceptarlos.
 *   2. Completar los datos personales.
 *
 * Y al terminar, el aviso de que falta enviar el comprobante de pago por
 * WhatsApp, que es el paso que cierra la inscripción del lado de la
 * escuela.
 *
 * El paso 2 no se muestra hasta aceptar. No es solo cosmético: la
 * aceptación se envía como dato y el servidor la exige, así que no hay
 * forma de saltear el paso desde el navegador.
 */
export default function FlujoInscripcion({ variante, terminos, opcionesCursada }) {
  const [acepta, setAcepta] = useState(false);
  const [paso, setPaso] = useState(1);

  const VACIO = {
    nombre: "",
    apellido: "",
    dni: "",
    fechaNacimiento: "",
    celular: "",
    email: "",
    curso: variante.nombre,
    cursada: opcionesCursada.length === 1 ? opcionesCursada[0].valor : "",
    aceptaTerminos: false,
    sitioWeb: "",
  };

  const [valores, setValores] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState("inicial");
  const [mensajeError, setMensajeError] = useState("");

  const formRef = useRef(null);
  const pasoDosRef = useRef(null);

  // Al pasar al formulario, se lleva el foco y la vista hasta ahí.
  useEffect(() => {
    if (paso !== 2) return;
    pasoDosRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    pasoDosRef.current?.querySelector("input")?.focus({ preventScroll: true });
  }, [paso]);

  const actualizar = (campo) => (evento) => {
    setValores((previo) => ({ ...previo, [campo]: evento.target.value }));
    if (errores[campo]) {
      setErrores((previo) => {
        const siguiente = { ...previo };
        delete siguiente[campo];
        return siguiente;
      });
    }
  };

  const continuar = () => {
    setValores((previo) => ({ ...previo, aceptaTerminos: true }));
    setPaso(2);
  };

  const enfocarPrimerError = (mapa) => {
    const primero = Object.keys(mapa)[0];
    if (!primero) return;
    formRef.current?.querySelector(`[name="${primero}"]`)?.focus();
  };

  async function enviar(evento) {
    evento.preventDefault();
    setMensajeError("");

    const resultado = esquemaInscripcion.safeParse(valores);

    if (!resultado.success) {
      const mapa = erroresPorCampo(resultado);
      setErrores(mapa);
      setEstado("error");
      enfocarPrimerError(mapa);
      return;
    }

    setEstado("enviando");
    setErrores({});

    try {
      const respuesta = await fetch("/api/inscripcion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resultado.data),
      });

      const cuerpo = await respuesta.json();

      if (!respuesta.ok) {
        if (cuerpo.errores) {
          setErrores(cuerpo.errores);
          enfocarPrimerError(cuerpo.errores);
        }
        setMensajeError(cuerpo.mensaje ?? "No pudimos enviar la inscripción.");
        setEstado("error");
        return;
      }

      setEstado("enviado");
    } catch {
      setMensajeError(
        "No pudimos conectarnos. Revisá tu conexión o escribinos por WhatsApp."
      );
      setEstado("error");
    }
  }

  /* ---------- Paso 3: listo ---------- */
  if (estado === "enviado") {
    return (
      <div className={estilos.exito} role="status">
        <h2 className={estilos.exitoTitulo}>Recibimos tu inscripción</h2>
        <p className={estilos.exitoTexto}>
          Ya tenemos tus datos para el {variante.nombre}.
        </p>

        <div className={estilos.ultimoPaso}>
          <h3 className={estilos.ultimoPasoTitulo}>Falta un paso</h3>
          <p className={estilos.ultimoPasoTexto}>
            Enviános el <strong>comprobante de pago por WhatsApp</strong>. Con
            eso queda confirmada tu inscripción y podés empezar a cursar.
          </p>
          {hayWhatsApp && (
            <a
              className={estilos.exitoWhatsapp}
              href={linkWhatsApp(
                `Hola! Acabo de completar la inscripción al ${variante.nombre}. Les envío el comprobante de pago.`
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconoWhatsApp size={18} />
              Enviar comprobante
            </a>
          )}
        </div>
      </div>
    );
  }

  const enviando = estado === "enviando";

  return (
    <div className={estilos.flujo}>
      {/* ---------- Paso 1: Términos ---------- */}
      <section className={estilos.paso} aria-labelledby="paso-terminos">
        <p className={estilos.pasoNumero}>Paso 1 de 2</p>
        <h2 className={estilos.pasoTitulo} id="paso-terminos">
          Términos y Condiciones
        </h2>
        <p className={estilos.pasoBajada}>
          Leelos con atención. Son las condiciones de cursada del{" "}
          {variante.nombre}.
        </p>

        <div className={estilos.documento} tabIndex={0} role="region" aria-label="Términos y Condiciones">
          {/*
            El destacado del documento, si lo trae. Es la primera línea
            del `.txt` y acá va adentro del recuadro, con los puntos: lo
            que se acepta es el documento entero, y si una condición vive
            en ese renglón tiene que leerse antes de tildar la casilla.
          */}
          {terminos.encabezado && (
            <p className={estilos.destacado}>{terminos.encabezado}</p>
          )}

          {/*
            Los mismos bloques que la página de /terminos, en el orden
            del archivo y sin saltear ninguno. Entre los puntos numerados
            puede haber párrafos sueltos, así que va en `div` y no en
            `ol`: una lista ordenada no admite párrafos entre sus ítems.
          */}
          <div className={estilos.puntos}>
            {terminos.bloques.map((bloque, indice) =>
              bloque.tipo === "punto" ? (
                <div
                  className={estilos.punto}
                  key={`p-${bloque.numero}-${indice}`}
                >
                  <span className={estilos.numero}>{bloque.numero}</span>
                  <p>{bloque.texto}</p>
                </div>
              ) : (
                <p key={`t-${indice}`}>{bloque.texto}</p>
              )
            )}
          </div>
        </div>

        {paso === 1 && (
          <div className={estilos.aceptacion}>
            <label className={estilos.check}>
              <input
                type="checkbox"
                checked={acepta}
                onChange={(e) => setAcepta(e.target.checked)}
              />
              <span>
                Leí y acepto todas las condiciones del {variante.nombre}.
              </span>
            </label>

            <button
              type="button"
              className={estilos.continuar}
              onClick={continuar}
              disabled={!acepta}
            >
              Continuar
              <IconoFlecha width={18} height={18} />
            </button>
          </div>
        )}

        {paso === 2 && (
          <p className={estilos.aceptado}>Aceptaste los Términos y Condiciones</p>
        )}
      </section>

      {/* ---------- Paso 2: datos ---------- */}
      {paso === 2 && (
        <section
          ref={pasoDosRef}
          className={estilos.paso}
          aria-labelledby="paso-datos"
        >
          <p className={estilos.pasoNumero}>Paso 2 de 2</p>
          <h2 className={estilos.pasoTitulo} id="paso-datos">
            Tus datos
          </h2>
          <p className={estilos.pasoBajada}>
            Con esto quedás anotado en el {variante.nombre}.
          </p>

          <form ref={formRef} className={estilos.form} onSubmit={enviar} noValidate>
            <div className={estilos.fila}>
              <Campo
                id="nombre"
                etiqueta="Nombre"
                valor={valores.nombre}
                onChange={actualizar("nombre")}
                error={errores.nombre}
                autoComplete="given-name"
                requerido
              />
              <Campo
                id="apellido"
                etiqueta="Apellido"
                valor={valores.apellido}
                onChange={actualizar("apellido")}
                error={errores.apellido}
                autoComplete="family-name"
                requerido
              />
            </div>

            <div className={estilos.fila}>
              <Campo
                id="dni"
                etiqueta="DNI"
                valor={valores.dni}
                onChange={actualizar("dni")}
                error={errores.dni}
                inputMode="numeric"
                ayuda="Sin puntos ni espacios"
                requerido
              />
              <Campo
                id="fechaNacimiento"
                etiqueta="Fecha de nacimiento"
                tipo="date"
                valor={valores.fechaNacimiento}
                onChange={actualizar("fechaNacimiento")}
                error={errores.fechaNacimiento}
                autoComplete="bday"
                requerido
              />
            </div>

            <div className={estilos.fila}>
              <Campo
                id="celular"
                etiqueta="Celular"
                tipo="tel"
                valor={valores.celular}
                onChange={actualizar("celular")}
                error={errores.celular}
                autoComplete="tel"
                requerido
              />
              <Campo
                id="email"
                etiqueta="Email"
                tipo="email"
                valor={valores.email}
                onChange={actualizar("email")}
                error={errores.email}
                autoComplete="email"
                requerido
              />
            </div>

            <div className={estilos.campo}>
              <label className={estilos.etiqueta} htmlFor="cursada">
                Día y horario de cursada
                <span className={estilos.requerido} aria-hidden="true">
                  *
                </span>
              </label>

              {opcionesCursada.length > 0 ? (
                <select
                  id="cursada"
                  name="cursada"
                  className={`${estilos.select} ${errores.cursada ? estilos.conError : ""}`}
                  value={valores.cursada}
                  onChange={actualizar("cursada")}
                  aria-invalid={errores.cursada ? "true" : undefined}
                  aria-describedby={errores.cursada ? "cursada-error" : undefined}
                  required
                >
                  <option value="">Elegí una opción</option>
                  {opcionesCursada.map((opcion) => (
                    <option key={opcion.valor} value={opcion.valor}>
                      {opcion.etiqueta}
                    </option>
                  ))}
                </select>
              ) : (
                <Campo
                  id="cursada"
                  etiqueta=""
                  valor={valores.cursada}
                  onChange={actualizar("cursada")}
                  error={errores.cursada}
                  ayuda="Indicá el día y horario que acordaste con la escuela"
                  requerido
                />
              )}

              {errores.cursada && opcionesCursada.length > 0 && (
                <p id="cursada-error" className={estilos.error} role="alert">
                  {errores.cursada}
                </p>
              )}
            </div>

            {/* Trampa anti-spam */}
            <div className={estilos.trampa} aria-hidden="true">
              <label htmlFor="sitioWeb">No completes este campo</label>
              <input
                id="sitioWeb"
                name="sitioWeb"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={valores.sitioWeb}
                onChange={actualizar("sitioWeb")}
              />
            </div>

            {mensajeError && (
              <p className={estilos.alerta} role="alert">
                {mensajeError}
              </p>
            )}

            <button type="submit" className={estilos.enviar} disabled={enviando}>
              {enviando ? "Enviando…" : "Enviar inscripción"}
            </button>

            <p className={estilos.nota}>
              Usamos tus datos únicamente para gestionar tu inscripción.
            </p>
          </form>
        </section>
      )}
    </div>
  );
}
