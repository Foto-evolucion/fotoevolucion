import Link from "next/link";
import Figura from "@/components/ui/Figura";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Reveal from "@/components/ui/Reveal";
import Boton from "@/components/ui/Boton";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { workshops, hayWorkshops } from "@/content/workshops";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import estilos from "./workshops.module.css";
import Migas from "@/components/layout/Migas";
import DatosEstructurados from "@/components/DatosEstructurados";
import { listaWorkshops } from "@/lib/structured-data";

export const metadata = {
  title: "Workshops y seminarios",
  description:
    "Talleres cortos y seminarios de fotografía en Castelar, partido de Morón. Para sumar una habilidad puntual sin comprometerse con una cursada anual.",
  alternates: { canonical: "/workshops" },
};

export default function PaginaWorkshops() {
  return (
    <>
      <DatosEstructurados datos={listaWorkshops()} />

      <section className={`contenedor ${estilos.hero}`}>
        <Migas items={[{ href: "/workshops" }]} />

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
                {/* El id le da dirección propia a cada taller —/workshops#…—
                      aunque no tenga página propia. Es la URL que
                      declaran sus datos estructurados. */}
                  <article className={estilos.taller} id={taller.slug}>
                  {taller.imagen && (
                    <Figura
                      clave={taller.imagen}
                      zoom
                      radio="ninguno"
                      className={estilos.tallerFoto}
                      sizes="(max-width: 64rem) 100vw, 33vw"
                    />
                  )}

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
                    className={estilos.tallerCta}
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

      <section className={estilos.franjaOscura} data-tono="oscuro">
        <div className={`contenedor ${estilos.contexto}`}>
        <h2 className={estilos.contextoTitulo}>
          Para quiénes son estos talleres
        </h2>
        <p>
          A diferencia del Curso Inicial y del Profesional, que son cursadas
          anuales, los workshops son propuestas cortas y enfocadas en un tema.
          Sirven para quien necesita resolver algo puntual: emprendedores que
          quieren fotografiar sus propios productos, personas que ya sacan
          fotos y quieren ordenar su técnica, o alumnos y egresados que buscan
          profundizar en un área.
        </p>
        <p>
          No hace falta tener formación previa ni equipo propio, y se dictan en
          la misma sede de Castelar donde funcionan{" "}
          <Link className={estilos.enlace} href="/cursos">
            los cursos regulares
          </Link>
          . Si buscás una formación más larga, la{" "}
          <Link className={estilos.enlace} href="/carrera">
            Carrera de Fotografía
          </Link>{" "}
          son dos años. Escribinos por WhatsApp para consultar las próximas
          fechas.
        </p>
        </div>
      </section>

      <FranjaCTA
        mensaje={mensajes.cierreWorkshops}
        titulo="¿Te interesa algún taller?"
        tono="claro"
        bajada="Escribinos y te avisamos cuándo abre la próxima fecha."
        etiqueta="Consultar fechas"
      />
    </>
  );
}
