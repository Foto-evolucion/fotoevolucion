import Link from "next/link";
import Galeria from "@/components/media/Galeria";
import TituloSeccion from "@/components/ui/TituloSeccion";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { galeria } from "@/content/imagenes";
import estilos from "./galeria.module.css";
import { mensajes } from "@/lib/whatsapp";
import Migas from "@/components/layout/Migas";

export const metadata = {
  title: "Galería de trabajos",
  description:
    "Trabajos de alumnos: retrato, macro, producto, iluminación de estudio y nocturna. Escuela de fotografía en Castelar, zona oeste del Gran Buenos Aires.",
  alternates: { canonical: "/galeria" },
};

export default function PaginaGaleria() {
  return (
    <>
      <section className={`contenedor ${estilos.hero}`}>
        <Migas items={[{ nombre: "Galería", href: "/galeria" }]} />

        <TituloSeccion
          eyebrow="Galería"
          titulo="Una mirada que evoluciona"
          bajada="Trabajos de nuestros alumnos, realizados a lo largo de la cursada. Tocá una foto para verla en grande."
          nivel="h1"
          tamano="grande"
        />
      </section>

      {/* Las fotos van sobre fondo oscuro: es lo que hace cualquier sala
          de exposición, y acá el contraste las despega del fondo. */}
      <section className={estilos.franjaOscura} data-tono="oscuro">
        <div className="contenedor">
          <Galeria items={galeria} />
        </div>
      </section>

      <section className="contenedor">
        <div className={estilos.contexto}>
          <h2 className={estilos.contextoTitulo}>
            Lo que se practica en la escuela
          </h2>
          <p>
            Cada una de estas fotos salió de un ejercicio de clase. A lo largo
            de la cursada se trabaja retrato, fotografía macro, producto y
            publicidad, iluminación de estudio con flashes y modificadores,
            fotografía infantil, nocturna con larga exposición y producciones
            con modelos, tanto en el estudio como en salidas fotográficas
            fuera de la escuela.
          </p>
          <p>
            No son trabajos de alumnos avanzados seleccionados para la vidriera:
            son los ejercicios que hace cualquiera que cursa. Es la forma más
            honesta de mostrar qué se aprende acá, en Castelar y para toda la
            zona oeste del Gran Buenos Aires: llegan alumnos de Morón,
            Ituzaingó, Haedo y Ramos Mejía. Podés ver el programa completo en
            el{" "}
            <Link className={estilos.enlace} href="/cursos/inicial">
              Curso Inicial
            </Link>{" "}
            y el{" "}
            <Link className={estilos.enlace} href="/cursos/profesional">
              Curso Profesional
            </Link>
            , o conocer a{" "}
            <Link className={estilos.enlace} href="/staff">
              los docentes que las corrigen
            </Link>
            .
          </p>
        </div>
      </section>

      <FranjaCTA
        mensaje={mensajes.cierreGaleria}
        tono="claro"
        bajada="Estas fotos las hicieron alumnos como vos. Contanos qué te gustaría aprender."
      />
    </>
  );
}
