import Image from "next/image";
import Migas from "@/components/layout/Migas";
import DatosEstructurados from "@/components/DatosEstructurados";
import Placeholder from "@/components/ui/Placeholder";
import { IconoCampana } from "@/components/ui/Iconos";
import { listaWorkshops } from "@/lib/structured-data";
import { workshops, hayWorkshops } from "@/content/workshops";
import { linkWhatsApp, hayWhatsApp } from "@/lib/whatsapp";
import { imagen } from "@/content/imagenes";
import estilos from "./workshops.module.css";

export const metadata = {
  title: "Workshops",
  description:
    "Talleres cortos de fotografía en Morón, zona oeste. Para sumar una habilidad puntual sin comprometerse con una cursada anual.",
  alternates: { canonical: "/workshops" },
};

/**
 * Workshops.
 *
 * Tres tarjetas, una por taller, con la foto que mandó la escuela y su
 * texto tal cual. Ninguno tiene fecha todavía: por eso cada uno lleva la
 * chapa de «Próximamente» y un botón que abre WhatsApp pidiendo aviso,
 * con el nombre del taller escrito en el mensaje. Es lo que pide el
 * diseño y es lo honesto mientras no haya fechas que publicar.
 */
export default function PaginaWorkshops() {
  return (
    <main className={estilos.pagina}>
      <DatosEstructurados datos={listaWorkshops()} />
      <Migas items={[{ href: "/workshops" }]} />

      <section className={estilos.hero}>
        <div className={estilos.ancho}>
          <p className={estilos.eyebrow}>Talleres cortos</p>
          <h1>Workshops</h1>
          <p className={estilos.bajada}>
            Encuentros intensivos para aprender una técnica puntual y a tu
            ritmo.
          </p>
        </div>
      </section>

      {hayWorkshops && (
        <section className={estilos.grilla} aria-label="Workshops">
          {workshops.map((taller, i) => {
            const foto = imagen(taller.imagen);

            return (
              /* El id le da dirección propia a cada taller
                 —/workshops#…— aunque no tenga página. Es la URL que
                 declaran sus datos estructurados. */
              <article key={taller.slug} className={estilos.tarjeta} id={taller.slug}>
                <div
                  className={`${estilos.foto} ${foto.pendiente ? estilos.pendiente : ""}`}
                >
                  {foto.pendiente ? (
                    <Placeholder
                      descripcion={foto.alt}
                      clave={foto.clave}
                      ancho={foto.ancho}
                      alto={foto.alto}
                      nota={foto.nota}
                    />
                  ) : (
                    <Image
                      src={foto.src}
                      alt={foto.alt}
                      width={foto.ancho}
                      height={foto.alto}
                      sizes="(max-width: 60rem) 100vw, 23vw"
                      priority={i === 0}
                    />
                  )}
                </div>

                <div className={estilos.cuerpo}>
                  <p className={estilos.meta}>
                    Workshop · <b>{String(i + 1).padStart(2, "0")}</b>
                  </p>
                  <h2>{taller.nombre}</h2>
                  <p className={estilos.resumen}>{taller.resumen}</p>

                  <p className={estilos.pronto}>
                    <i aria-hidden="true" />
                    Próximamente
                  </p>

                  {hayWhatsApp && (
                    <a
                      className={estilos.aviso}
                      href={linkWhatsApp(
                        `¡Hola! Quiero que me avisen cuando esté disponible el workshop de ${taller.nombre}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <IconoCampana width={17} height={17} />
                      Avisarme
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </main>
  );
}
