
import HeroHome from "@/components/sections/HeroHome";
import Marquee from "@/components/sections/Marquee";
import BloquePartido from "@/components/sections/BloquePartido";
import Beneficios from "@/components/sections/Beneficios";
import FranjaCTA from "@/components/sections/FranjaCTA";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Boton from "@/components/ui/Boton";
import Figura from "@/components/ui/Figura";
import Reveal from "@/components/ui/Reveal";
import { cursoPorSlug, carrera, valorPublicable } from "@/content/courses";
import { galeria, rotacionFormaciones } from "@/content/imagenes";
import { beneficios } from "@/content/beneficios";
import { director, ctaDirector } from "@/content/personas";
import CarruselResenias from "@/components/people/CarruselResenias";
import { reseñasVisibles, hayReseñas } from "@/content/reviews";
import { aniosTrayectoria, site } from "@/content/site";
import estilos from "./page.module.css";
import { mensajes } from "@/lib/whatsapp";
import Galeria from "@/components/media/Galeria";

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
  const inicial = cursoPorSlug("inicial");
  const profesional = cursoPorSlug("profesional");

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

      {/* ---------- Beneficios ---------- */}
      <section className={`contenedor ${estilos.seccion}`}>
          <TituloSeccion
            eyebrow="Por qué elegirnos"
            titulo="Mucho más que aprender fotografía"
            bajada="Todo lo que necesitás para crecer como fotógrafo, incluido en la cursada."
            className={estilos.tituloSuelto}
          />
          <Beneficios items={beneficios} />
        
      </section>

      {/* ---------- Instituto ---------- */}
      <section className={`${estilos.franjaOscura}`} data-tono="oscuro">
        <div className="contenedor">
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
        </div>
      </section>


      {/*
        Formaciones. Se parte en tres bloques para que el Curso Profesional
        vaya sobre fondo oscuro: el corte marca que es otro nivel, y de paso
        el scroll deja de ser una sucesión plana de bloques iguales.
      */}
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

        <BloquePartido
          eyebrow={inicial.eyebrow}
          titulo={inicial.nombre}
          duracion={valorPublicable(inicial.duracion)}
          descripcion={inicial.resumen}
          puntos={inicial.destacados}
          imagen={inicial.imagen}
          imagenes={rotacionFormaciones.inicial}
          orden={0}
          cta={{ href: `/cursos/${inicial.slug}`, etiqueta: "Más información" }}
        />
      </section>

      <section className={`${estilos.franjaOscura}`} data-tono="oscuro">
        <div className="contenedor">
          <BloquePartido
            eyebrow={profesional.eyebrow}
            titulo={profesional.nombre}
            duracion={valorPublicable(profesional.duracion)}
            descripcion={profesional.resumen}
            puntos={profesional.destacados}
            imagen={profesional.imagen}
            imagenes={rotacionFormaciones.profesional}
            invertido
            orden={1}
            cta={{
              href: `/cursos/${profesional.slug}`,
              etiqueta: "Más información",
            }}
          />
        </div>
      </section>

      <section className={`contenedor ${estilos.seccion}`}>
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
      </section>

      {/* ---------- Director ---------- */}
      <section className={`${estilos.franjaOscura}`} data-tono="oscuro">
        <div className="contenedor">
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

            {/* Dos obras de Omar asomando en las esquinas del retrato.

                Estaban en el boceto original y se habían perdido al pasar
                el sitio a Next: la clase `directorFoto` seguía acá pero
                nunca llegó a tener regla en el CSS.

                Son las dos primeras de la selección que /director muestra
                entera, así que la portada adelanta un par y la página del
                director las tiene todas. */}
            {director.obras.slice(0, 2).map((clave, indice) => (
              <Figura
                key={clave}
                clave={clave}
                zoom
                radio="normal"
                sizes="(max-width: 48rem) 1px, 18vw"
                className={`${estilos.obra} ${
                  indice === 0 ? estilos.obraArriba : estilos.obraAbajo
                }`}
              />
            ))}
          </Reveal>
        </div>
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
        {/* El mismo visor que usa /galeria: al hacer clic la foto se
            amplía, con flechas de teclado y cierre con Escape. La
            variante conserva el desfase alternado que tenía acá. */}
        <Galeria items={galeriaPortada} variante="portada" />
        
      </section>

      {/* ---------- Reseñas ---------- */}
      {hayReseñas && (
        <section className={`${estilos.franjaOscura}`} data-tono="oscuro">
        <div className="contenedor">
          <TituloSeccion
            eyebrow="Testimonios"
            titulo="Lo que dicen nuestros alumnos"
            bajada="Opiniones reales publicadas en Google por quienes pasaron por nuestras aulas."
            className={estilos.tituloSuelto}
          />
          <CarruselResenias reseñas={reseñasVisibles} />
        </div>
      </section>
      )}

      <FranjaCTA
        mensaje={mensajes.cierrePortada}
        tono="claro"
        bajada="Contanos qué te interesa y te ayudamos a elegir por dónde empezar."
      />
    </>
  );
}
