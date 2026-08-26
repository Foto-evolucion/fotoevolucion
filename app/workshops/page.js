import TituloSeccion from "@/components/ui/TituloSeccion";
import Reveal from "@/components/ui/Reveal";
import Boton from "@/components/ui/Boton";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { workshops, hayWorkshops } from "@/content/workshops";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import estilos from "./workshops.module.css";

export const metadata = {
  title: "Workshops y seminarios",
  description:
    "Talleres cortos y seminarios de fotografía en Castelar, para potenciar habilidades puntuales sin cursar una carrera completa.",
  alternates: { canonical: "/workshops" },
};

export default function PaginaWorkshops() {
  return (
    <>
      <section className={`contenedor ${estilos.hero}`}>
        <TituloSeccion
          eyebrow="Complementarios"
          titulo="Workshops y seminarios"
          bajada="Propuestas cortas para sumar una habilidad puntual, sin comprometerte con una cursada anual."
          nivel="h1"
          tamano="grande"
        />
      </section>

      <section className={`contenedor ${estilos.seccion}`}>
        {hayWorkshops ? (
          <ul className={estilos.lista}>
            {workshops.map((taller, indice) => (
              <Reveal as="li" key={taller.slug} demora={indice * 80}>
                <article className={estilos.taller}>
                  <div className={estilos.tallerTexto}>
                    {taller.duracion && (
                      <p className={estilos.meta}>{taller.duracion}</p>
                    )}
                    <h2 className={estilos.titulo}>{taller.nombre}</h2>
                    <p className={estilos.resumen}>{taller.resumen}</p>

                    {taller.contenidos.length > 0 && (
                      <ul className={estilos.puntos}>
                        {taller.contenidos.map((punto) => (
                          <li key={punto}>{punto}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <Boton
                    href={linkWhatsApp(mensajes.workshop(taller.nombre))}
                    variante="contorno"
                  >
                    Consultar fechas
                  </Boton>
                </article>
              </Reveal>
            ))}
          </ul>
        ) : (
          <p className={estilos.vacio}>
            Estamos preparando la próxima camada de talleres. Escribinos por
            WhatsApp y te avisamos cuando abran las inscripciones.
          </p>
        )}
      </section>

      <FranjaCTA
        titulo="¿Te interesa algún taller?"
        etiqueta="Consultar fechas"
      />
    </>
  );
}
