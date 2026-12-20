import Link from "next/link";
import Image from "next/image";
import Migas from "@/components/layout/Migas";
import DatosEstructurados from "@/components/DatosEstructurados";
import Placeholder from "@/components/ui/Placeholder";
import BloqueTrayectoria from "@/components/people/BloqueTrayectoria";
import { director } from "@/content/personas";
import { personalidades, premios, curriculum } from "@/content/director";
import { imagen } from "@/content/imagenes";
import { aniosTrayectoria } from "@/content/site";
import { fichaDirector } from "@/lib/structured-data";
import estilos from "./director.module.css";

export const metadata = {
  title: `${director.nombre}, director`,
  description: `${director.nombre} enseña fotografía desde hace ${aniosTrayectoria()} años y dirige Foto Evolución, la escuela de fotografía de Morón, en la zona oeste del Gran Buenos Aires.`,
  alternates: { canonical: "/director" },
};

/**
 * Una foto, con su marcador si todavía no llegó.
 *
 * Es la misma idea que en el resto del sitio: el hueco dice qué va ahí
 * y con qué medidas, para adentro, y desaparece solo cuando se carga el
 * archivo en `content/imagenes.js`.
 */
function Foto({ clave, className = "", encuadre, sizes, prioritaria = false }) {
  const foto = imagen(clave);

  return (
    <div className={className}>
      {foto.pendiente ? (
        <Placeholder
          descripcion={foto.alt}
          clave={foto.clave}
          ancho={foto.ancho}
          alto={foto.alto}
          nota={foto.nota}
        />
      ) : (
        <Image
          src={foto.src}
          alt={foto.alt}
          width={foto.ancho}
          height={foto.alto}
          sizes={sizes}
          priority={prioritaria}
          style={encuadre ? { objectPosition: encuadre } : undefined}
        />
      )}
    </div>
  );
}

/**
 * El director.
 *
 * Quién es, los retratos de personalidades que hizo, los premios
 * agrupados por concurso y el currículum completo. Todo sale de su CV,
 * en `content/director.js`.
 */
export default function PaginaDirector() {
  return (
    <main className={estilos.pagina}>
      <DatosEstructurados datos={fichaDirector()} />
      <Migas items={[{ href: "/director" }]} />

      <section className={`${estilos.ancho} ${estilos.hero}`}>
        <Foto
          clave="directorRetrato"
          className={estilos.retrato}
          sizes="(max-width: 60rem) 100vw, 45vw"
          prioritaria
        />

        <div>
          {/* Vuelve al equipo, que es de donde se llega acá. */}
          <Link className={estilos.volver} href="/staff">
            ← Staff
          </Link>
          <h1>{director.nombre}</h1>
          <p className={estilos.cargo}>Director de Foto Evolución</p>
          <p className={estilos.bio}>{director.bio}</p>
          {director.matricula && (
            <p className={estilos.matricula}>{director.matricula}</p>
          )}
        </div>
      </section>

      {/* ---------- Personalidades ---------- */}
      <section
        className={`${estilos.ancho} ${estilos.seccion}`}
        aria-labelledby="personalidades"
      >
        <p className={estilos.eyebrow}>Retratos</p>
        <h2 id="personalidades">Personalidades</h2>

        <div className={estilos.personalidades}>
          {personalidades.map((persona) => (
            <figure
              key={persona.nombre}
              className={`${estilos.personalidad} ${persona.destacada ? estilos.destacada : ""}`}
            >
              <Foto
                clave={persona.imagen}
                className={estilos.foto}
                encuadre={persona.encuadre}
                sizes="(max-width: 60rem) 100vw, 30vw"
              />
              <figcaption>
                <b>{persona.nombre}</b>
                <span>{persona.pie}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- Premios ---------- */}
      <section className={estilos.franja} aria-labelledby="premios">
        <div className={`${estilos.ancho} ${estilos.premios}`}>
          <div className={estilos.intro}>
            <h2 id="premios">Premios</h2>
            <p>
              Ordenados por el concurso o salón donde los ganó. Abrí cada uno
              para ver las obras premiadas.
            </p>
          </div>

          <div className={estilos.lista}>
            {premios.map((premio, i) => (
              <details key={premio.concurso} className={estilos.concurso}>
                <summary>
                  <span className={estilos.orden}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={estilos.titulo}>
                    <b>{premio.concurso}</b>
                    <em>{premio.periodo}</em>
                  </span>
                </summary>

                <div className={estilos.obras}>
                  {premio.obras.map((obra) => (
                    <figure key={obra.imagen} className={estilos.obra}>
                      <Foto
                        clave={obra.imagen}
                        className={estilos.foto}
                        sizes="(max-width: 60rem) 50vw, 190px"
                      />
                      <figcaption>
                        <b>{obra.que}</b>
                        <span>{obra.cuando}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Currículum ---------- */}
      <section
        className={`${estilos.ancho} ${estilos.seccion}`}
        aria-labelledby="curriculum"
      >
        <p className={estilos.eyebrow}>Trayectoria</p>
        <h2 id="curriculum">Currículum</h2>

        <div className={estilos.curriculum}>
          {curriculum.map((bloque, i) => (
            <BloqueTrayectoria
              key={bloque.titulo}
              numero={i + 1}
              titulo={bloque.titulo}
              items={bloque.items}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
