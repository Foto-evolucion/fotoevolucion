import BloquePartido from "@/components/sections/BloquePartido";
import FranjaCTA from "@/components/sections/FranjaCTA";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Reveal from "@/components/ui/Reveal";
import Boton from "@/components/ui/Boton";
import Figura from "@/components/ui/Figura";
import { cursos, carrera, valorPublicable } from "@/content/courses";
import { disciplinas, rotacionFormaciones } from "@/content/imagenes";
import { workshops } from "@/content/workshops";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import PreguntasFrecuentes from "@/components/sections/PreguntasFrecuentes";
import DatosEstructurados from "@/components/DatosEstructurados";
import { listaCursos } from "@/lib/structured-data";
import estilos from "./cursos.module.css";

export const metadata = {
  title: "Cursos de Fotografía en Castelar",
  description:
    "Curso Inicial, Profesional y Carrera de Fotografía en Castelar, partido de Morón. Clases presenciales, grupos reducidos y préstamo de equipos.",
  alternates: { canonical: "/cursos" },
};

export default function PaginaCursos() {
  return (
    <>
      <DatosEstructurados datos={listaCursos()} />

      <section className={`contenedor ${estilos.hero}`}>
        <TituloSeccion
          eyebrow="Formación"
          titulo="Nuestros cursos"
          bajada="Aprendé fotografía desde cero, perfeccioná tu técnica y desarrollá una mirada propia."
          nivel="h1"
          tamano="grande"
          alineado="centro"
        />
      </section>

      <section className={`contenedor ${estilos.seccion}`}>
        <div className={estilos.fichas}>
          {cursos.map((curso, indice) => (
            <BloquePartido
              key={curso.slug}
              eyebrow={`${curso.eyebrow}${
                valorPublicable(curso.duracion)
                  ? ` · ${valorPublicable(curso.duracion)}`
                  : ""
              }`}
              titulo={curso.nombre}
              descripcion={curso.descripcion}
              puntos={curso.destacados}
              imagen={curso.imagen}
              imagenes={rotacionFormaciones[curso.slug]}
              nivelTitulo="h2"
              invertido={indice % 2 === 1}
              orden={indice}
              cta={{
                href: `/cursos/${curso.slug}`,
                etiqueta: "Ver detalles del curso",
              }}
            />
          ))}

          <BloquePartido
            eyebrow={`${carrera.eyebrow} · ${carrera.duracion}`}
            titulo={carrera.nombre}
            descripcion={carrera.descripcion}
            puntos={carrera.destacados}
            imagen={carrera.imagen}
            imagenes={rotacionFormaciones.carrera}
            nivelTitulo="h2"
            orden={2}
            cta={{ href: "/carrera", etiqueta: "Ver la carrera" }}
          />
        </div>
      </section>

      {/* ---------- Aprender haciendo ---------- */}
      <section className={`${estilos.disciplinas} ancho-total`} data-tono="oscuro">
        <div className="contenedor">
          <TituloSeccion
            titulo="Aprender haciendo"
            bajada="Las disciplinas que practicamos en la escuela, con ejercicios reales y salidas de campo."
            alineado="centro"
            className={estilos.tituloDisciplinas}
          />

          <ul className={estilos.tira}>
            {disciplinas.map((disciplina, indice) => (
              <Reveal
                as="li"
                key={disciplina.etiqueta}
                demora={indice * 60}
                className={estilos.disciplina}
              >
                <Figura
                  clave={disciplina.clave}
                  zoom
                  radio="normal"
                  sizes="(max-width: 48rem) 50vw, 20vw"
                />
                <p className={estilos.disciplinaNombre}>{disciplina.etiqueta}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Workshops ---------- */}
      {workshops.length > 0 && (
        <section className={`contenedor ${estilos.seccion}`}>
          <div className={estilos.encabezado}>
            <TituloSeccion
              eyebrow="Complementarios"
              titulo="También podés seguir aprendiendo"
              bajada="Talleres cortos y seminarios para potenciar habilidades puntuales."
            />
            <Boton href="/workshops" variante="contorno">
              Ver todos
            </Boton>
          </div>

          <ul className={estilos.workshops}>
            {workshops.map((taller, indice) => (
              <Reveal as="li" key={taller.slug} demora={indice * 70}>
                <article className={estilos.taller}>
                  <h3 className={estilos.tallerTitulo}>{taller.nombre}</h3>
                  <p className={estilos.tallerTexto}>{taller.resumen}</p>
                  <a
                    className={estilos.tallerEnlace}
                    href={linkWhatsApp(mensajes.workshop(taller.nombre))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Consultar fechas →
                  </a>
                </article>
              </Reveal>
            ))}
          </ul>
        </section>
      )}

      {/* Resumen. Las diez completas y el FAQPage de los datos
          estructurados viven en /preguntas-frecuentes. */}
      <PreguntasFrecuentes limite={5} enlaceMas />

      <FranjaCTA />
    </>
  );
}
