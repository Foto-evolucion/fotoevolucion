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
import { contarTemas } from "@/content/temarios";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import DatosEstructurados from "@/components/DatosEstructurados";
import { carreraCompleta } from "@/lib/structured-data";
import estilos from "./carrera.module.css";
import Beneficios from "@/components/sections/Beneficios";
import { beneficios } from "@/content/beneficios";
import Migas from "@/components/layout/Migas";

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
        <Migas items={[{ nombre: "Carrera", href: "/carrera" }]} />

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
                {/* La meta va en su propia fila, cruzando las dos
                    columnas: así el número comparte fila solo con el
                    título y se centra contra él. Antes compartía fila
                    con todo el cuerpo, que es alto, y quedaba arriba.

                    Tampoco dice ya "Año 1": el círculo con el número ya
                    comunica el orden, y los dos juntos confundían. */}
                {duracion && (
                  <p className={estilos.pasoMeta}>{duracion} de cursada</p>
                )}

                <div className={estilos.pasoNumero}>
                  <span>{String(indice + 1).padStart(2, "0")}</span>
                </div>

                <h3 className={estilos.pasoTitulo}>{curso.nombre}</h3>

                <div className={estilos.pasoCuerpo}>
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

      {/* ---------- El mapa de los dos años ----------
          Acá no se repiten los cincuenta temas, que ya están en la
          página de cada curso: se muestran los diez bloques como mapa.
          Es lo que hace visible que la carrera completa es otra cosa y
          no dos cursos sueltos uno al lado del otro. */}
      <section className={`contenedor ${estilos.seccion}`}>
        <TituloSeccion
          eyebrow="El programa"
          titulo="Los dos años, de un vistazo"
          bajada={`${cursos.reduce(
            (total, curso) => total + contarTemas(curso.temario),
            0
          )} temas en total, agrupados en diez bloques temáticos.`}
          className={estilos.tituloSuelto}
        />

        <div className={estilos.mapa}>
          {cursos.map((curso, indice) => (
            <Reveal
              key={curso.slug}
              demora={indice * 90}
              className={estilos.mapaAnio}
            >
              <p className={estilos.mapaMeta}>Año {indice + 1}</p>
              <h3 className={estilos.mapaTitulo}>{curso.nombre}</h3>

              <ul className={estilos.mapaBloques}>
                {curso.temario.map((grupo) => (
                  <li key={grupo.bloque}>{grupo.bloque}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Lo que incluye la cursada ----------
          Va entre el mapa y el cierre: así la página sigue alternando
          claro y oscuro sin tocar el orden de lo que ya estaba. */}
      <section className={estilos.franjaOscura} data-tono="oscuro">
        <div className="contenedor">
          <TituloSeccion
            eyebrow="Incluido en la cursada"
            titulo="Mucho más que una clase"
            bajada="Los dos años incluyen lo necesario para que tu única preocupación sea aprender."
            className={estilos.tituloSuelto}
          />
          <Beneficios items={beneficios} />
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
