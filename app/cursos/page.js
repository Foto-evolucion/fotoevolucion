import FichaFormacion from "@/components/sections/FichaFormacion";
import CierrePortada from "@/components/sections/CierrePortada";
import { cursos, carrera, valorPublicable } from "@/content/courses";
import { rotacionFormaciones, imagen } from "@/content/imagenes";
import Migas from "@/components/layout/Migas";
import DatosEstructurados from "@/components/DatosEstructurados";
import { listaCursos } from "@/lib/structured-data";
import estilos from "./cursos.module.css";

export const metadata = {
  title: "Cursos de Fotografía en Morón",
  description:
    "Curso Inicial, Profesional y Carrera de Fotografía en Morón, zona oeste del Gran Buenos Aires. Clases presenciales y grupos reducidos.",
  alternates: { canonical: "/cursos" },
};

/* El diseño muestra cuatro fotos por curso. Tenemos seis cargadas de
   cada uno; las dos restantes quedan para la ficha de cada curso. */
const FOTOS_POR_CURSO = 4;

export default function PaginaCursos() {
  const inicial = cursos.find((curso) => curso.slug === "inicial");
  const profesional = cursos.find((curso) => curso.slug === "profesional");

  /* Las rutas se resuelven en el servidor: la tarjeta no tiene por qué
     saber dónde viven los archivos. */
  const fotosDe = (claves) =>
    claves.slice(0, FOTOS_POR_CURSO).map((clave) => {
      const foto = imagen(clave);
      return { src: foto.src, alt: foto.alt };
    });

  return (
    <main className={estilos.pagina}>
      {/* El diseño no muestra migas de pan, pero su marcado sirve igual:
          es lo que le explica a Google que esta página cuelga de la
          portada, y lo que hace que en los resultados aparezca
          "fotoevolucion.com.ar › cursos" en vez de la URL cruda. Sin
          `visible`, Migas no dibuja nada y deja solo ese dato. */}
      <Migas items={[{ href: "/cursos" }]} />
      <DatosEstructurados datos={listaCursos()} />

      <section className={estilos.encabezado}>
        <div className="contenedor">
          <small>Formación</small>
          <h1>Nuestros cursos</h1>
          <p>
            Aprendé fotografía desde cero, perfeccioná tu técnica y desarrollá
            una mirada propia.
          </p>
        </div>
      </section>

      <FichaFormacion
        eyebrow={inicial.eyebrow}
        duracion={valorPublicable(inicial.duracion)}
        titulo={inicial.nombre}
        texto={inicial.resumen}
        puntos={inicial.destacados}
        fotos={fotosDe(rotacionFormaciones.inicial)}
        enlace={`/cursos/${inicial.slug}`}
        etiquetaEnlace="Ver detalles del curso"
      />

      <FichaFormacion
        eyebrow={profesional.eyebrow}
        duracion={valorPublicable(profesional.duracion)}
        titulo={profesional.nombre}
        texto={profesional.resumen}
        puntos={profesional.destacados}
        fotos={fotosDe(rotacionFormaciones.profesional)}
        enlace={`/cursos/${profesional.slug}`}
        etiquetaEnlace="Ver detalles del curso"
        invertida
      />

      <FichaFormacion
        id="carrera"
        eyebrow={carrera.eyebrow}
        duracion={carrera.duracion}
        titulo={carrera.nombre}
        texto={carrera.resumen}
        puntos={carrera.destacados}
        fotos={[
          {
            src: "/images/cursos/carrera/collage.jpg",
            alt: "Collage de trabajos de los alumnos de la Carrera de Fotografía",
          },
        ]}
        enlace="/carrera"
        etiquetaEnlace="Ver la carrera"
      />

      <CierrePortada
        titulo="Tu próxima fotografía empieza acá"
        bajada="Contanos qué te interesa y te ayudamos a elegir por dónde empezar."
      />
    </main>
  );
}
