import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";
import { site } from "@/content/site";

/**
 * Imagen que se ve al compartir el sitio por WhatsApp, Facebook o
 * cualquier chat que muestre vista previa de enlaces.
 *
 * Importa más de lo que parece: la escuela manda los enlaces de
 * inscripción por WhatsApp todo el tiempo, y sin esta imagen el mensaje
 * llega como texto pelado.
 *
 * El logo se usa tal cual, sin recortar ni modificar: solo se compone
 * sobre el negro de marca. El PNG trae aire transparente alrededor, y
 * acá eso juega a favor porque hace de margen.
 *
 * Se genera en el build, no en cada visita.
 */

export const alt = `${site.nombre} — Escuela de Fotografía en Castelar`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Imagen() {
  const logo = await fs.readFile(
    path.join(process.cwd(), "public", "brand", "logo-horizontal.png")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          backgroundColor: "#262b30",
          /* Un halo celeste muy tenue detrás del logo, para que el bloque
             no sea un rectángulo negro plano. */
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgba(71,174,233,0.20), rgba(38,43,48,0) 62%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${logo.toString("base64")}`}
          alt=""
          width={760}
          height={222}
        />

        <div
          style={{
            display: "flex",
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#47aee9",
          }}
        >
          Escuela de Fotografía
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: "0.06em",
            color: "rgba(232,236,238,0.7)",
          }}
        >
          Castelar · Buenos Aires
        </div>
      </div>
    ),
    size
  );
}
