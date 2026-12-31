"use client";

import { useRef, useState } from "react";
import { esquemaInscripcion, erroresPorCampo } from "@/lib/schemas";
import { linkWhatsApp, hayWhatsApp } from "@/lib/whatsapp";
import Campo from "./Campo";
import Link from "next/link";
import { IconoWhatsApp } from "@/components/ui/Iconos";
import estilos from "./FlujoInscripcion.module.css";

/**
 * El formulario de inscripción, y al terminar el aviso de que falta
 * enviar el comprobante de pago por WhatsApp, que es el paso que cierra
 * la inscripción del lado de la escuela.
 *
 * **Era un flujo de dos pasos y dejó de serlo el 30/12/2026.** El primero
 * mostraba los Términos del curso enteros, con su casilla de aceptación,
 * y recién después aparecían los datos. El problema apareció al sumarle
 * la aceptación a `/terminos/<curso>`: quien venía de ahí los aceptaba,
 * llegaba acá y se encontraba el mismo documento y la misma casilla otra
 * vez. Dos páginas para lo mismo, y la sospecha de que la primera no
 * había servido.
 *
 * Ahora el documento se lee y se acepta en un solo lugar,
 * `/terminos/<curso>`, y esto es nada más el formulario. La aceptación
 * queda igual de declarada: va en una línea arriba del botón de enviar,
 * con el enlace al documento completo.
 *
 * `aceptaTerminos` se manda en `true` desde el vamos porque el servidor
 * lo exige, y a esta altura del recorrido la aceptación ya ocurrió.
 */
export default function FlujoInscripcion({ variante, opcionesCursada }) {
  const VACIO = {
    nombre: "",
    apellido: "",
    dni: "",
    fechaNacimiento: "",
    celular: "",
    email: "",
    curso: variante.nombre,
    cursada: opcionesCursada.length === 1 ? opcionesCursada[0].valor : "",
    aceptaTerminos: true,
    sitioWeb: "",
  };

  const [valores, setValores] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState("inicial");
  const [mensajeError, setMensajeError] = useState("");

  const formRef = useRef(null);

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
      {/*
        ---------- Los datos ----------

        Antes acá arriba había un paso 1 que volvía a mostrar los
        Términos enteros con su propia casilla de aceptación. Se sacó el
        30/12/2026: el documento ya se lee y se acepta en
        /terminos/<curso>, que es de donde viene quien llega hasta acá.
        Pedir lo mismo dos veces, con el mismo texto, hace dudar de si la
        primera vez sirvió.

        Quien entra derecho a esta dirección también tiene la aceptación
        a la vista: va arriba del botón de enviar, con el enlace al
        documento completo.
      */}
      <section className={estilos.paso} aria-labelledby="paso-datos">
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

          {/*
            La aceptación, en una línea y sin casilla.

            La casilla vive en /terminos/<curso>, que es donde el
            documento se lee entero. Acá alcanza con dejar constancia y
            con el enlace, para quien entró derecho a esta dirección o
            quiera volver a leerlo.
          */}
          <p className={estilos.nota}>
            Al enviar confirmás que leíste y aceptás los{" "}
            <Link href={`/terminos/${variante.terminos}`}>
              Términos y Condiciones
            </Link>{" "}
            del {variante.nombre}.
          </p>

          <button type="submit" className={estilos.enviar} disabled={enviando}>
            {enviando ? "Enviando…" : "Enviar inscripción"}
          </button>

          <p className={estilos.nota}>
            Usamos tus datos únicamente para gestionar tu inscripción.
          </p>
        </form>
      </section>
    </div>
  );
}
