import Figura from "@/components/ui/Figura";
import FiguraRotativa from "@/components/ui/FiguraRotativa";
import {
  rotacionFormaciones,
  imagen,
  SEGUNDOS_FORMACION,
} from "@/content/imagenes";
import Boton from "@/components/ui/Boton";
import Reveal from "@/components/ui/Reveal";
import TituloSeccion from "@/components/ui/TituloSeccion";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { cursos, carrera, valorPublicable } from "@/content/courses";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import DatosEstructurados from "@/components/DatosEstructurados";
import { carreraCompleta } from "@/lib/structured-data";
import estilos from "./carrera.module.css";

export const metadata = {
  title: "Carrera de Fotografía en Castelar",
  description:
    "Carrera de Fotografía de dos años en Castelar: el Curso Inicial y el Curso Profesional integrados en un recorrido completo, con portafolio profesional al egresar.",
  alternates: { canonical: "/carrera" },
};

export default function PaginaCarrera() {
  const rotativas = rotacionFormaciones.carrera
    .map((clave) => imagen(clave))
    .filter((foto) => foto.src);

  return (
    <>
      <DatosEstructurados datos={carreraCompleta()} />

      <section className={`contenedor ${estilos.hero}`}>
        <div className={estilos.heroTexto}>
          <p className={estilos.meta}>
            {carrera.eyebrow} · {carrera.duracion}
          </p>
          <h1 className={estilos.titulo}>{carrera.nombre}</h1>
          <p className={estilos.descripcion}>{carrera.descripcion}</p>
          <Boton href={linkWhatsApp(mensajes.carrera)} tamano="grande">
            Consultar por WhatsApp
          </Boton>
        </div>

        <div>
          {rotativas.length > 0 ? (
            <FiguraRotativa
              fotos={rotativas}
              segundos={SEGUNDOS_FORMACION}
              prioritaria
              sizes="(max-width: 64rem) 100vw, 42vw"
            />
          ) : (
            <Figura
              clave={carrera.imagen}
              prioritaria
              sizes="(max-width: 64rem) 100vw, 42vw"
            />
          )}
        </div>
      </section>

      {/* ---------- El recorrido ---------- */}
      <section className={estilos.franjaOscura} data-tono="oscuro">
        <div className="contenedor">
        <TituloSeccion
          eyebrow="El recorrido"
          titulo="Cómo se cursa la carrera"
          bajada="Dos niveles consecutivos. Cada uno tiene sentido por sí solo, y juntos forman la carrera completa."
          className={estilos.tituloSuelto}
        />

        {/* Numerada porque es una secuencia real: no se puede cursar el
            segundo nivel sin haber aprobado el primero. */}
        <ol className={estilos.recorrido}>
          {cursos.map((curso, indice) => {
            const duracion = valorPublicable(curso.duracion);

            return (
              <Reveal
                as="li"
                key={curso.slug}
                demora={indice * 90}
                className={estilos.paso}
              >
                <div className={estilos.pasoNumero}>
                  <span>{String(indice + 1).padStart(2, "0")}</span>
                </div>

                <div className={estilos.pasoCuerpo}>
                  <p className={estilos.pasoMeta}>
                    {[`Año ${indice + 1}`, duracion].filter(Boolean).join(" · ")}
                  </p>
                  <h3 className={estilos.pasoTitulo}>{curso.nombre}</h3>
                  <p className={estilos.pasoTexto}>{curso.resumen}</p>

                  <ul className={estilos.pasoPuntos}>
                    {curso.destacados.map((punto) => (
                      <li key={punto}>{punto}</li>
                    ))}
                  </ul>

                  {curso.certificacion && (
                    <p className={estilos.pasoCertificado}>
                      {curso.certificacion}
                    </p>
                  )}

                  <Boton href={`/cursos/${curso.slug}`} variante="contorno">
                    Ver el {curso.nombre}
                  </Boton>
                </div>
              </Reveal>
            );
          })}
        </ol>
        </div>
      </section>

      <FranjaCTA
        titulo="Empezá la carrera este año"
        tono="claro"
        bajada="Te contamos cómo se organizan los dos años y qué días hay lugar."
        mensaje={mensajes.carrera}
        etiqueta="Consultar por WhatsApp"
      />
    </>
  );
}
