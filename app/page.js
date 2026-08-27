
import HeroHome from "@/components/sections/HeroHome";
import Marquee from "@/components/sections/Marquee";
import BloquePartido from "@/components/sections/BloquePartido";
import Cita from "@/components/sections/Cita";
import Beneficios from "@/components/sections/Beneficios";
import FranjaCTA from "@/components/sections/FranjaCTA";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Boton from "@/components/ui/Boton";
import Figura from "@/components/ui/Figura";
import Reveal from "@/components/ui/Reveal";
import { cursos, carrera, valorPublicable } from "@/content/courses";
import { galeria, rotacionFormaciones } from "@/content/imagenes";
import { beneficios } from "@/content/beneficios";
import { director, ctaDirector } from "@/content/personas";
import CarruselResenias from "@/components/people/CarruselResenias";
import { reseñasVisibles, hayReseñas } from "@/content/reviews";
import { aniosTrayectoria, site } from "@/content/site";
import estilos from "./page.module.css";

export const metadata = {
  title: "Escuela de Fotografía en Castelar | Foto Evolución",
  description: site.descripcion,
  alternates: { canonical: "/" },
};

/*
  La galería de la portada va en tres columnas, así que la cantidad tiene
  que ser múltiplo de 3: con 5 quedaba un hueco en la última fila. Se
  redondea hacia abajo por las dudas, para que sumar o sacar fotos en
  content/imagenes.js nunca vuelva a dejar la grilla coja.
*/
const COLUMNAS_GALERIA = 3;
const FILAS_GALERIA = 2;

export default function Home() {
  const galeriaPortada = galeria.slice(
    0,
    Math.min(
      COLUMNAS_GALERIA * FILAS_GALERIA,
      Math.floor(galeria.length / COLUMNAS_GALERIA) * COLUMNAS_GALERIA
    )
  );

  return (
    <>
      <HeroHome />

      <Marquee />

      {/* ---------- Instituto ---------- */}
      <section className={`contenedor ${estilos.seccion}`}>
        <div className={estilos.instituto}>
          <div className={estilos.institutoTexto}>
            <TituloSeccion
              eyebrow="Instituto"
              titulo="Una escuela donde la fotografía se vive"
              bajada={`Con ${aniosTrayectoria()} años de trayectoria, Foto Evolución es un espacio dedicado a enseñar fotografía desde la práctica y el acompañamiento cercano.`}
            />
            <Boton href="/instituto" variante="contorno">
              Conocé el instituto
            </Boton>
          </div>

          <div className={estilos.institutoDetalle}>
            <p className={estilos.destacado}>
              No solo enseñamos a manejar una cámara. Formamos fotógrafos con
              mirada propia, capaces de entender la luz, la composición y el
              lenguaje visual para expresarse con libertad.
            </p>
          </div>
        </div>
      </section>

      <Cita texto="La fotografía combina técnica, creatividad y sensibilidad. Buscamos que cada alumno desarrolle esas tres cosas para poder contar lo suyo." />

      {/* ---------- Formaciones ---------- */}
      <section className={`contenedor ${estilos.seccion}`} id="formaciones">
        <div className={estilos.encabezado}>
          <TituloSeccion
            eyebrow="Formación"
            titulo="Encontrá tu camino en la fotografía"
            bajada="Nuestras formaciones acompañan cada etapa de tu crecimiento, desde la primera cámara hasta el portafolio profesional."
          />
          <Boton href="/cursos" variante="contorno">
            Ver todos los cursos
          </Boton>
        </div>

        <div className={estilos.formaciones}>
          {cursos.map((curso, indice) => (
            <BloquePartido
              key={curso.slug}
              eyebrow={curso.eyebrow}
              titulo={curso.nombre}
              duracion={valorPublicable(curso.duracion)}
              descripcion={curso.resumen}
              puntos={curso.destacados}
              imagen={curso.imagen}
              imagenes={rotacionFormaciones[curso.slug]}
              invertido={indice % 2 === 1}
              orden={indice}
              cta={{
                href: `/cursos/${curso.slug}`,
                etiqueta: "Más información",
              }}
            />
          ))}

          <BloquePartido
            eyebrow={carrera.eyebrow}
            titulo={carrera.nombre}
            duracion={carrera.duracion}
            descripcion={carrera.resumen}
            puntos={carrera.destacados}
            imagen={carrera.imagen}
            imagenes={rotacionFormaciones.carrera}
            orden={2}
            cta={{ href: "/carrera", etiqueta: "Ver la carrera" }}
          />
        </div>
      </section>

      {/* ---------- Beneficios ---------- */}
      <section className={`contenedor ${estilos.seccion}`}>
        <TituloSeccion
          eyebrow="Por qué elegirnos"
          titulo="Mucho más que aprender fotografía"
          bajada="Todo lo que necesitás para crecer como fotógrafo, incluido en la cursada."
          className={estilos.tituloSuelto}
        />
        <Beneficios items={beneficios} columnas={3} />
      </section>

      {/* ---------- Director ---------- */}
      <section className={`contenedor ${estilos.seccion}`}>
        <div className={estilos.director}>
          <Reveal className={estilos.directorTexto}>
            <TituloSeccion
              eyebrow={director.rol}
              titulo={director.nombre}
              tamano="grande"
            />
            {director.parrafos.map((parrafo) => (
              <p key={parrafo} className={estilos.parrafo}>
                {parrafo}
              </p>
            ))}
            <Boton href="/director" variante="contorno">
              {ctaDirector}
            </Boton>
          </Reveal>

          <Reveal className={estilos.directorFoto} demora={80}>
            <Figura
              clave={director.imagen}
              sizes="(max-width: 64rem) 100vw, 45vw"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------- Galería ---------- */}
      <section className={`contenedor ${estilos.seccion}`}>
        <div className={estilos.encabezado}>
          <TituloSeccion
            eyebrow="Galería"
            titulo="Una mirada que evoluciona"
            bajada="Trabajos realizados por nuestros alumnos a lo largo de su formación."
          />
          <Boton href="/galeria" variante="contorno">
            Ver la galería
          </Boton>
        </div>
        <ul className={estilos.galeria}>
          {galeriaPortada.map((item, indice) => (
            <Reveal
              as="li"
              key={item.clave}
              demora={indice * 70}
              className={estilos.galeriaItem}
            >
              <Figura
                clave={item.clave}
                zoom
                sizes="(max-width: 48rem) 100vw, (max-width: 64rem) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ---------- Reseñas ---------- */}
      {hayReseñas && (
        <section className={`contenedor ${estilos.seccion}`}>
          <TituloSeccion
            eyebrow="Testimonios"
            titulo="Lo que dicen nuestros alumnos"
            bajada="Opiniones reales publicadas en Google por quienes pasaron por nuestras aulas."
            className={estilos.tituloSuelto}
          />
          <CarruselResenias reseñas={reseñasVisibles} />
        </section>
      )}

      <FranjaCTA />
    </>
  );
}
