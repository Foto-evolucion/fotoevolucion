"use client";

import Reveal from "@/components/ui/Reveal";
import FotoAmpliable from "@/components/media/FotoAmpliable";
import { useVisor } from "@/components/media/Visor";
import { disciplinas } from "@/content/imagenes";
import estilos from "./cursos.module.css";

/**
 * La tira de disciplinas, ampliable.
 *
 * Cada foto lleva debajo el nombre de la disciplina, así que la etiqueta
 * queda fuera del disparador: se lee, no se toca.
 *
 * Vive aparte de la página porque el visor necesita estado y la página es
 * de servidor.
 */
export default function Disciplinas() {
  const { fotos, abrir, visor } = useVisor(disciplinas.map((d) => d.clave));

  return (
    <>
      <ul className={estilos.tira}>
        {disciplinas.map((disciplina, indice) => (
          <Reveal
            as="li"
            key={disciplina.etiqueta}
            demora={indice * 60}
            className={estilos.disciplina}
          >
            <FotoAmpliable
              foto={fotos[indice]}
              abrir={abrir}
              zoom
              radio="normal"
              sizes="(max-width: 48rem) 50vw, 17vw"
            />
            <p className={estilos.disciplinaNombre}>{disciplina.etiqueta}</p>
          </Reveal>
        ))}
      </ul>

      {visor}
    </>
  );
}
