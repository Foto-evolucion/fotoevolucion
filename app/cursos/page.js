import BloquePartido from "@/components/sections/BloquePartido";
import Disciplinas from "./Disciplinas";
import FranjaCTA from "@/components/sections/FranjaCTA";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Reveal from "@/components/ui/Reveal";
import Boton from "@/components/ui/Boton";
import { cursoPorSlug, carrera, valorPublicable } from "@/content/courses";
import { rotacionFormaciones } from "@/content/imagenes";
import { workshops } from "@/content/workshops";
import { mensajes } from "@/lib/whatsapp";
import PreguntasFrecuentes from "@/components/sections/PreguntasFrecuentes";
import DatosEstructurados from "@/components/DatosEstructurados";
import { listaCursos } from "@/lib/structured-data";
import estilos from "./cursos.module.css";
import Migas from "@/components/layout/Migas";

export const metadata = {
  title: "Cursos de Fotografía en Castelar",
  description:
    "Curso Inicial, Profesional y Carrera de Fotografía en Castelar, partido de Morón. Clases presenciales, grupos reducidos y préstamo de equipos.",
  alternates: { canonical: "/cursos" },
};

export default function PaginaCursos() {
  const inicial = cursoPorSlug("inicial");
  const profesional = cursoPorSlug("profesional");

  return (
    <>
      <DatosEstructurados datos={listaCursos()} />

      <section className={`contenedor ${estilos.hero}`}>
        <Migas items={[{ href: "/cursos" }]} />

        <TituloSeccion
          eyebrow="Formación"
          titulo="Nuestros cursos"
          bajada="Aprendé fotografía desde cero, perfeccioná tu técnica y desarrollá una mirada propia."
          nivel="h1"
          tamano="grande"
          alineado="centro"
        />
      </section>

      {/*
        Mismo criterio que la portada: el Curso Profesional sobre fondo
        oscuro. El corte marca que es otro nivel y no una tercera ficha
        igual a las otras dos.
      */}
      <section className={`contenedor ${estilos.seccion}`}>
        <BloquePartido
          eyebrow={inicial.eyebrow}
          duracion={valorPublicable(inicial.duracion)}
          titulo={inicial.nombre}
          descripcion={inicial.resumen}
          puntos={inicial.destacados}
          imagen={inicial.imagen}
          imagenes={rotacionFormaciones.inicial}
          nivelTitulo="h2"
          orden={0}
          cta={{
            href: `/cursos/${inicial.slug}`,
            etiqueta: "Ver detalles del curso",
          }}
        />
      </section>

      <section className={`${estilos.franjaOscura}`} data-tono="oscuro">
        <div className="contenedor">
          <BloquePartido
            eyebrow={profesional.eyebrow}
            duracion={valorPublicable(profesional.duracion)}
            titulo={profesional.nombre}
            descripcion={profesional.resumen}
            puntos={profesional.destacados}
            imagen={profesional.imagen}
            imagenes={rotacionFormaciones.profesional}
            nivelTitulo="h2"
            invertido
            orden={1}
            cta={{
              href: `/cursos/${profesional.slug}`,
              etiqueta: "Ver detalles del curso",
            }}
          />
        </div>
      </section>

      <section className={`contenedor ${estilos.seccion}`}>
        <BloquePartido
          eyebrow={carrera.eyebrow}
          duracion={carrera.duracion}
          titulo={carrera.nombre}
          descripcion={carrera.resumen}
          puntos={carrera.destacados}
          imagen={carrera.imagen}
          imagenes={rotacionFormaciones.carrera}
          nivelTitulo="h2"
          orden={2}
          cta={{ href: "/carrera", etiqueta: "Ver la carrera" }}
        />
      </section>

      {/* ---------- Aprender haciendo ---------- */}
      <section className={`${estilos.disciplinas}`} data-tono="oscuro">
        <div className="contenedor">
          <TituloSeccion
            titulo="Aprender haciendo"
            bajada="Ejercicios realizados por los alumnos de nuestros cursos."
            alineado="centro"
            className={estilos.tituloDisciplinas}
          />
        </div>

        {/* Fuera del contenedor: el carrusel se mide contra la pantalla
            entera, así las fotos de los extremos se van por el borde en
            vez de terminar todas dentro de una caja de 1200px. */}
        <Disciplinas />
      </section>

      {/* ---------- Workshops ---------- */}
      {workshops.length > 0 && (
        <section className={`contenedor ${estilos.seccion}`}>
          <div className={estilos.encabezado}>
            <TituloSeccion
              eyebrow="Workshops y más"
              titulo="Otras experiencias"
              bajada="Talleres cortos para potenciar habilidades puntuales."
            />
            <Boton
              href="/workshops"
              variante="contorno"
              className={estilos.encabezadoCta}
            >
              Todos los workshops
            </Boton>
          </div>

          <ul className={estilos.workshops}>
            {workshops.map((taller, indice) => (
              <Reveal as="li" key={taller.slug} demora={indice * 70}>
                <article className={estilos.taller}>
                  <h3 className={estilos.tallerTitulo}>{taller.nombre}</h3>
                  <p className={estilos.tallerTexto}>{taller.resumen}</p>
                  {/* Los talleres no tienen página propia, pero sí
                      dirección: /workshops le deja a cada uno un ancla
                      con su nombre, y ahí están la foto, el detalle y el
                      botón para consultar fechas. */}
                  <Boton
                    href={`/workshops#${taller.slug}`}
                    variante="contorno"
                    className={estilos.tallerCta}
                  >
                    Ver detalles del curso
                  </Boton>
                </article>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {/* Resumen. Las diez completas y el FAQPage de los datos
          estructurados viven en /preguntas-frecuentes. */}
      <section className={`${estilos.franjaOscura}`} data-tono="oscuro">
        <PreguntasFrecuentes limite={5} enlaceMas sinRelleno grupo="faq-resumen" />
      </section>

      <FranjaCTA
        mensaje={mensajes.cierreCursos}
        tono="claro"
        bajada="Escribinos y te contamos cómo son las clases, los días y todo lo que necesites saber."
      />
    </>
  );
}
