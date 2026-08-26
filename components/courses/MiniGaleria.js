import Figura from "@/components/ui/Figura";
import Reveal from "@/components/ui/Reveal";
import TituloSeccion from "@/components/ui/TituloSeccion";
import estilos from "./MiniGaleria.module.css";

/**
 * Mosaico de trabajos del curso, sobre franja oscura.
 *
 * Reproduce el bloque "Aprender haciendo" del boceto de Curso Inicial:
 * cuatro piezas alternando 8/4 y 4/8 columnas.
 */
export default function MiniGaleria({ claves, titulo = "Aprender haciendo" }) {
  if (!claves?.length) return null;

  return (
    <section className={`${estilos.franja} ancho-total`} data-tono="oscuro">
      <div className="contenedor">
        <TituloSeccion
          titulo={titulo}
          bajada="Trabajos realizados por alumnos durante la cursada de este nivel."
          alineado="centro"
          className={estilos.titulo}
        />

        <ul className={estilos.mosaico}>
          {claves.map((clave, indice) => (
            <Reveal
              as="li"
              key={clave}
              demora={indice * 70}
              className={estilos.pieza}
              data-forma={indice % 4 === 0 || indice % 4 === 3 ? "ancha" : "cuadrada"}
            >
              <Figura
                clave={clave}
                sizes="(max-width: 48rem) 100vw, 60vw"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
