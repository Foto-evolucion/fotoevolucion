import MosaicoGaleria from "@/components/media/MosaicoGaleria";
import Migas from "@/components/layout/Migas";
import { galeria, imagen } from "@/content/imagenes";
import estilos from "./galeria.module.css";

export const metadata = {
  title: "Galería de trabajos",
  description:
    "Trabajos de alumnos: retrato, macro, producto, iluminación de estudio y nocturna. Escuela de fotografía en Morón, zona oeste del Gran Buenos Aires.",
  alternates: { canonical: "/galeria" },
};

export default function PaginaGaleria() {
  /* Las rutas y los textos alternativos se resuelven acá, en el
     servidor: el mosaico no tiene por qué saber dónde viven los
     archivos. */
  const fotos = galeria.map((foto) => {
    const registrada = imagen(foto.clave);
    return {
      src: registrada.src,
      alt: registrada.alt || foto.titulo,
      titulo: foto.titulo,
    };
  });

  return (
    <main className={estilos.pagina}>
      {/* Sin `visible`: no dibuja nada, solo deja el dato que le explica
          a Google que esta página cuelga de la portada. */}
      <Migas items={[{ href: "/galeria" }]} />

      <div className={estilos.contenido}>
        <h1 className={estilos.titulo}>El arte de detener el tiempo.</h1>
        <MosaicoGaleria fotos={fotos} />
      </div>
    </main>
  );
}
