import { esquemaInscripcion, erroresPorCampo } from "@/lib/schemas";
import { permitido, ipDeLaPeticion } from "@/lib/rate-limit";

/**
 * Recibe el formulario de inscripción y lo envía a la casilla de la
 * escuela.
 *
 * No se guarda nada en base de datos. La escuela pidió recibirlo por
 * correo, y como el formulario incluye DNI y fecha de nacimiento, cuantos
 * menos lugares guarden esos datos, mejor: quedan solo en la casilla
 * institucional, que ya es donde manejan el resto de la documentación.
 *
 * El correo deja constancia de la aceptación de los Términos: qué
 * documento se aceptó y en qué momento exacto.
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

function fechaArgentina(iso) {
  return new Date(iso).toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "America/Argentina/Buenos_Aires",
  });
}

function momentoArgentina() {
  return new Date().toLocaleString("es-AR", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Argentina/Buenos_Aires",
  });
}

export async function POST(request) {
  const ip = ipDeLaPeticion(request);
  const limite = permitido(`inscripcion:${ip}`);

  if (!limite.ok) {
    return Response.json(
      {
        ok: false,
        mensaje: `Recibimos varios envíos desde este dispositivo. Probá de nuevo en ${limite.esperaMinutos} minutos, o escribinos por WhatsApp.`,
      },
      { status: 429 }
    );
  }

  let datos;
  try {
    datos = await request.json();
  } catch {
    return Response.json(
      { ok: false, mensaje: "No pudimos leer el formulario." },
      { status: 400 }
    );
  }

  // Se valida en el servidor con el mismo esquema que usó el navegador.
  const resultado = esquemaInscripcion.safeParse(datos);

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

  // Bot: se responde OK para no darle pistas de que fue filtrado.
  if (resultado.data.sitioWeb) {
    return Response.json({ ok: true });
  }

  const {
    nombre,
    apellido,
    dni,
    fechaNacimiento,
    celular,
    email,
    curso,
    cursada,
  } = resultado.data;

  const apiKey = process.env.RESEND_API_KEY;
  const destino = process.env.INSCRIPCION_DESTINO || process.env.CONTACTO_DESTINO;

  if (!apiKey || !destino) {
    console.error(
      "[inscripcion] Falta RESEND_API_KEY o la casilla de destino en el entorno."
    );
    return Response.json(
      {
        ok: false,
        mensaje:
          "No pudimos registrar la inscripción en este momento. Escribinos por WhatsApp y la completamos con vos.",
      },
      { status: 503 }
    );
  }

  const fila = (etiqueta, valor) => `
    <tr>
      <td style="padding:6px 14px 6px 0;color:#7a848d;font-size:13px;white-space:nowrap;">${escapar(etiqueta)}</td>
      <td style="padding:6px 0;color:#262b30;font-size:15px;font-weight:600;">${escapar(valor)}</td>
    </tr>`;

  const cuerpo = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;">
      <h2 style="color:#262b30;margin:0 0 4px;">Nueva inscripción</h2>
      <p style="color:#47aee9;font-weight:bold;margin:0 0 20px;font-size:14px;">
        ${escapar(curso)}
      </p>

      <table style="border-collapse:collapse;width:100%;">
        ${fila("Nombre", `${nombre} ${apellido}`)}
        ${fila("DNI", dni)}
        ${fila("Fecha de nacimiento", fechaArgentina(fechaNacimiento))}
        ${fila("Celular", celular)}
        ${fila("Email", email)}
        ${fila("Cursada elegida", cursada)}
      </table>

      <p style="margin:22px 0 0;padding:12px 16px;background:#eef7fd;border-left:3px solid #47aee9;color:#262b30;font-size:13px;">
        Aceptó los Términos y Condiciones del ${escapar(curso)}<br>
        <span style="color:#7a848d;">el ${escapar(momentoArgentina())}</span>
      </p>

      <p style="margin:20px 0 0;color:#7a848d;font-size:13px;">
        Falta que envíe el comprobante de pago por WhatsApp.
      </p>
    </div>`;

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
        subject: `Inscripción: ${nombre} ${apellido} — ${curso}`,
        html: cuerpo,
      }),
    });

    if (!respuesta.ok) {
      const detalle = await respuesta.text();
      console.error("[inscripcion] Resend respondió con error:", detalle);
      throw new Error("Falló el envío");
    }
  } catch (error) {
    console.error("[inscripcion]", error);
    return Response.json(
      {
        ok: false,
        mensaje:
          "No pudimos registrar la inscripción. Escribinos por WhatsApp y la completamos con vos.",
      },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
