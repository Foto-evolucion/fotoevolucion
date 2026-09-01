"use client";

import FotoAmpliable from "@/components/media/FotoAmpliable";
import { useVisor } from "@/components/media/Visor";
import Reveal from "@/components/ui/Reveal";
import TituloSeccion from "@/components/ui/TituloSeccion";
import estilos from "./MiniGaleria.module.css";

/**
 * Trabajos del curso, sobre franja oscura.
 *
 * La grilla se decide según las fotos que haya:
 *
 * - Si todas comparten proporción, va una grilla pareja de tres
 *   columnas, que es lo que corresponde a un conjunto homogéneo.
 * - Si hay mezcla de formas, se usa el mosaico alternado del boceto de
 *   Curso Inicial: piezas de 8 y 4 columnas.
 *
 * Sin esto, seis fotos cuadradas entraban en un mosaico pensado para
 * cuatro piezas de formas alternadas y quedaban desparejas.
 */
export default function MiniGaleria({ claves, titulo = "Aprender haciendo" }) {
  if (!claves?.length) return null;

  const { fotos, abrir, visor } = useVisor(claves);

  const proporciones = new Set(
    fotos.map((f) => (f.ancho / f.alto).toFixed(2))
  );
  const homogenea = proporciones.size === 1;

  return (
    <section className={`${estilos.franja}`} data-tono="oscuro">
      <div className="contenedor">
        <TituloSeccion
          titulo={titulo}
          bajada="Trabajos realizados por alumnos durante la cursada de este nivel."
          alineado="centro"
          className={estilos.titulo}
        />

        <ul
          className={estilos.grilla}
          data-modo={homogenea ? "pareja" : "mosaico"}
        >
          {fotos.map((foto, indice) => (
            <Reveal
              as="li"
              key={foto.clave}
              demora={indice * 70}
              className={estilos.pieza}
              data-forma={
                indice % 4 === 0 || indice % 4 === 3 ? "ancha" : "cuadrada"
              }
            >
              <FotoAmpliable
                foto={foto}
                abrir={abrir}
                sizes="(max-width: 48rem) 100vw, (max-width: 64rem) 50vw, 33vw"
              />
            </Reveal>
          ))}
        </ul>
      </div>

      {visor}
    </section>
  );
}
