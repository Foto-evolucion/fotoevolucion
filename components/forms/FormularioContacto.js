"use client";

import { useRef, useState } from "react";
import { esquemaContacto, erroresPorCampo } from "@/lib/schemas";
import { linkWhatsApp, mensajes, hayWhatsApp } from "@/lib/whatsapp";
import Campo from "./Campo";
import estilos from "./FormularioContacto.module.css";

const VACIO = {
  nombre: "",
  apellido: "",
  email: "",
  telefono: "",
  mensaje: "",
  sitioWeb: "",
};

/**
 * Formulario de contacto.
 *
 * Valida en el navegador para dar respuesta inmediata, y el servidor
 * vuelve a validar con el mismo esquema. Los errores del servidor pisan
 * a los del cliente, así que si alguien saltea el JavaScript igual recibe
 * los mensajes correctos.
 *
 * El foco se mueve al primer campo con error para que quien navegue con
 * teclado o lector de pantalla sepa qué corregir.
 */
export default function FormularioContacto() {
  const [valores, setValores] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState("inicial"); // inicial | enviando | enviado | error
  const [mensajeError, setMensajeError] = useState("");
  const formRef = useRef(null);

  const actualizar = (campo) => (evento) => {
    setValores((previo) => ({ ...previo, [campo]: evento.target.value }));

    // El error del campo se limpia apenas la persona empieza a corregirlo.
    if (errores[campo]) {
      setErrores((previo) => {
        const siguiente = { ...previo };
        delete siguiente[campo];
        return siguiente;
      });
    }
  };

  const enfocarPrimerError = (mapaErrores) => {
    const primero = Object.keys(mapaErrores)[0];
    if (!primero) return;
    formRef.current?.querySelector(`[name="${primero}"]`)?.focus();
  };

  async function enviar(evento) {
    evento.preventDefault();
    setMensajeError("");

    const resultado = esquemaContacto.safeParse(valores);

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
      const respuesta = await fetch("/api/contacto", {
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
        setMensajeError(cuerpo.mensaje ?? "No pudimos enviar la consulta.");
        setEstado("error");
        return;
      }

      setValores(VACIO);
      setEstado("enviado");
    } catch {
      setMensajeError(
        "No pudimos conectarnos. Revisá tu conexión o escribinos por WhatsApp."
      );
      setEstado("error");
    }
  }

  if (estado === "enviado") {
    return (
      <div className={estilos.exito} role="status">
        <h2 className={estilos.exitoTitulo}>Recibimos tu consulta</h2>
        <p className={estilos.exitoTexto}>
          Te vamos a responder a la brevedad. Si necesitás una respuesta más
          rápida, escribinos por WhatsApp.
        </p>
        <div className={estilos.exitoAcciones}>
          {hayWhatsApp && (
            <a
              className={estilos.exitoWhatsapp}
              href={linkWhatsApp(mensajes.general)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ir a WhatsApp
            </a>
          )}
          <button
            type="button"
            className={estilos.exitoOtra}
            onClick={() => setEstado("inicial")}
          >
            Enviar otra consulta
          </button>
        </div>
      </div>
    );
  }

  const enviando = estado === "enviando";

  return (
    <form ref={formRef} className={estilos.form} onSubmit={enviar} noValidate>
      <div className={estilos.fila}>
        <Campo
          id="nombre"
          etiqueta="Nombre"
          valor={valores.nombre}
          onChange={actualizar("nombre")}
          error={errores.nombre}
          autoComplete="given-name"
          placeholder="Tu nombre"
          reservaError
          marcaRequerido={false}
          requerido
        />
        <Campo
          id="apellido"
          etiqueta="Apellido"
          valor={valores.apellido}
          onChange={actualizar("apellido")}
          error={errores.apellido}
          autoComplete="family-name"
          placeholder="Tu apellido"
          reservaError
          opcional
        />
      </div>

      <Campo
        id="email"
        etiqueta="Mail"
        tipo="email"
        valor={valores.email}
        onChange={actualizar("email")}
        error={errores.email}
        autoComplete="email"
        placeholder="nombre@mail.com"
        reservaError
        marcaRequerido={false}
        requerido
      />

      <Campo
        id="telefono"
        etiqueta="Teléfono"
        tipo="tel"
        valor={valores.telefono}
        onChange={actualizar("telefono")}
        error={errores.telefono}
        autoComplete="tel"
        placeholder="11 1234-5678"
        reservaError
        marcaRequerido={false}
        requerido
      />

      <Campo
        id="mensaje"
        etiqueta="Mensaje"
        multilinea
        filas={6}
        valor={valores.mensaje}
        onChange={actualizar("mensaje")}
        error={errores.mensaje}
        placeholder="Contanos qué curso te interesa o qué querés saber"
        reservaError
        marcaRequerido={false}
        requerido
      />

      {/* Trampa anti-spam: oculta para las personas, visible para los bots. */}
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
        {enviando ? "Enviando…" : "Enviar"}
      </button>

      <p className={estilos.nota}>
        Usamos tus datos únicamente para responderte esta consulta.
      </p>
    </form>
  );
}
