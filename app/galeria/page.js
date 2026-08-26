import Galeria from "@/components/media/Galeria";
import TituloSeccion from "@/components/ui/TituloSeccion";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { galeria } from "@/content/imagenes";
import estilos from "./galeria.module.css";

export const metadata = {
  title: "Galería de trabajos",
  description:
    "Fotografías realizadas por alumnos de Foto Evolución durante su formación en la escuela, en Castelar.",
  alternates: { canonical: "/galeria" },
};

export default function PaginaGaleria() {
  return (
    <>
      <section className={`contenedor ${estilos.hero}`}>
        <TituloSeccion
          eyebrow="Galería"
          titulo="Una mirada que evoluciona"
          bajada="Trabajos de nuestros alumnos, realizados a lo largo de la cursada. Tocá una foto para verla en grande."
          nivel="h1"
          tamano="grande"
        />
      </section>

      <section className={`contenedor ${estilos.seccion}`}>
        <Galeria items={galeria} />
      </section>

      <FranjaCTA />
    </>
  );
}
