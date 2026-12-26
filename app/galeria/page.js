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
      ancho: registrada.ancho,
      alto: registrada.alto,
      borrosa: registrada.borrosa,
    };
  });

  return (
    <main className={estilos.pagina}>
      {/* Sin `visible`: no dibuja nada, solo deja el dato que le explica
          a Google que esta página cuelga de la portada. */}
      <Migas items={[{ href: "/galeria" }]} />

      <div className={estilos.contenido}>
        {/* El encabezado no es el de la maqueta, que decía solo "El arte
            de detener el tiempo." en una línea liviana: la escuela pidió
            el 26/12/2026 el título con el nombre de la página y esa
            frase convertida en bajada. */}
        <h1 className={estilos.titulo}>Galería</h1>
        <p className={estilos.bajadaTitulo}>Fotografías hechas en clase</p>
        <MosaicoGaleria fotos={fotos} />
      </div>
    </main>
  );
}
