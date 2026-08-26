import { esquemaContacto, erroresPorCampo } from "@/lib/schemas";
import { permitido, ipDeLaPeticion } from "@/lib/rate-limit";

/**
 * Recibe las consultas del formulario de contacto y las manda por email.
 *
 * Todo lo sensible vive en variables de entorno del servidor: la API key
 * nunca sale de acá, y no lleva el prefijo NEXT_PUBLIC_ justamente para
 * que el bundler no la exponga al navegador.
 *
 * No se guarda nada en base de datos: una consulta de contacto se
 * responde y se archiva en la casilla. Meter una base para esto sería
 * agregar infraestructura y una superficie de datos personales sin
 * ninguna necesidad real.
 */

export const runtime = "nodejs";

/** Neutraliza los caracteres con significado en HTML. */
function escapar(valor) {
  return String(valor)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request) {
  // 1. Límite de envíos por IP.
  const ip = ipDeLaPeticion(request);
  const limite = permitido(ip);

  if (!limite.ok) {
    return Response.json(
      {
        ok: false,
        mensaje: `Recibimos varias consultas desde este dispositivo. Probá de nuevo en ${limite.esperaMinutos} minutos, o escribinos por WhatsApp.`,
      },
      { status: 429 }
    );
  }

  // 2. Lectura del cuerpo.
  let datos;
  try {
    datos = await request.json();
  } catch {
    return Response.json(
      { ok: false, mensaje: "No pudimos leer el formulario." },
      { status: 400 }
    );
  }

  // 3. Validación en el servidor, con el mismo esquema que usó el cliente.
  const resultado = esquemaContacto.safeParse(datos);

  if (!resultado.success) {
    return Response.json(
      {
        ok: false,
        mensaje: "Revisá los datos marcados.",
        errores: erroresPorCampo(resultado),
      },
      { status: 422 }
    );
  }

  // 4. Trampa anti-spam: si el campo oculto vino lleno, lo completó un bot.
  //    Se responde OK a propósito, para no darle pistas de que fue filtrado.
  if (resultado.data.sitioWeb) {
    return Response.json({ ok: true });
  }

  const { nombre, apellido, email, telefono, mensaje } = resultado.data;

  // 5. Envío.
  const apiKey = process.env.RESEND_API_KEY;
  const destino = process.env.CONTACTO_DESTINO;

  if (!apiKey || !destino) {
    console.error(
      "[contacto] Falta RESEND_API_KEY o CONTACTO_DESTINO en el entorno."
    );
    return Response.json(
      {
        ok: false,
        mensaje:
          "No pudimos enviar la consulta en este momento. Escribinos por WhatsApp y te respondemos enseguida.",
      },
      { status: 503 }
    );
  }

  const cuerpo = `
    <h2>Nueva consulta desde la web</h2>
    <p><strong>Nombre:</strong> ${escapar(nombre)} ${escapar(apellido)}</p>
    <p><strong>Email:</strong> ${escapar(email)}</p>
    <p><strong>Teléfono:</strong> ${escapar(telefono)}</p>
    <p><strong>Mensaje:</strong></p>
    <p>${escapar(mensaje).replaceAll("\n", "<br>")}</p>
  `;

  try {
    const respuesta = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Web Foto Evolución <web@fotoevolucion.com.ar>",
        to: [destino],
        reply_to: email,
        subject: `Consulta web de ${nombre} ${apellido}`,
        html: cuerpo,
      }),
    });

    if (!respuesta.ok) {
      const detalle = await respuesta.text();
      console.error("[contacto] Resend respondió con error:", detalle);
      throw new Error("Fallo el envío");
    }
  } catch (error) {
    console.error("[contacto]", error);
    return Response.json(
      {
        ok: false,
        mensaje:
          "No pudimos enviar la consulta. Probá de nuevo o escribinos por WhatsApp.",
      },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
