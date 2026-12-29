import Link from "next/link";
import Image from "next/image";
import Migas from "@/components/layout/Migas";
import DatosEstructurados from "@/components/DatosEstructurados";
import Placeholder from "@/components/ui/Placeholder";
import IconoBeneficio from "@/components/ui/IconoBeneficio";
import FotosCurso from "@/components/courses/FotosCurso";
import AprenderHaciendo from "@/components/courses/AprenderHaciendo";
import { cursos, carrera, valorPublicable } from "@/content/courses";
import { temarioPdf } from "@/content/temarios";
import { fotosCarrera, clavesEncabezado, imagen } from "@/content/imagenes";
import { linkWhatsApp, mensajes, hayWhatsApp } from "@/lib/whatsapp";
import { carreraCompleta } from "@/lib/structured-data";
import estilos from "./carrera.module.css";

export const metadata = {
  title: "Carrera de Fotografía en Morón",
  description:
    "Carrera de Fotografía de dos años en Morón: el Curso Inicial y el Curso Profesional integrados en un recorrido completo, con portafolio profesional al egresar.",
  alternates: { canonical: "/carrera" },
};

/* Los cinco de siempre, acá como círculos celestes. */
const INCLUIDO = [
  { texto: "Certificación", icono: "certificado" },
  { texto: "Préstamo de equipos", icono: "camara" },
  { texto: "Estudio equipado", icono: "estudio" },
  { texto: "Apuntes propios", icono: "apuntes" },
  { texto: "Acompañante docente", icono: "seguimiento" },
];

/**
 * La carrera.
 *
 * Los dos cursos contados como un recorrido: cada año con su tarjeta,
 * lo que viene incluido, el programa de los dos niveles numerado de
 * corrido —del 01 al 10— y el cierre.
 *
 * Todo lo que dice de cada curso sale de `content/courses.js`, el mismo
 * lugar del que lo toman sus fichas: así no puede pasar que la carrera
 * prometa una cosa y la ficha del curso otra.
 */
export default function PaginaCarrera() {
  const [inicial, profesional] = cursos;
  const anios = [
    { curso: inicial, numero: 1 },
    { curso: profesional, numero: 2 },
  ];

  const foto = imagen(carrera.imagen);
  const mensaje = mensajes.carrera ?? mensajes.general;

  const trabajos = fotosCarrera
    .map((clave) => imagen(clave))
    .filter((item) => item.src);

  return (
    <main className={estilos.pagina}>
      <DatosEstructurados datos={carreraCompleta()} />
      <Migas items={[{ href: "/carrera" }]} />

      <section className={estilos.hero}>
        <div className={estilos.ancho}>
          <div>
            <p className={estilos.eyebrow}>
              {carrera.eyebrow} . {carrera.duracion}
            </p>
            {/* Ver la nota del mismo caso en /instituto: sin el `{" "}`
                el título se extrae como «Carrerade Fotografía». */}
            <h1>
              Carrera{" "}
              <br />
              de Fotografía
            </h1>
            {/* El botón va solo en el cierre, como en el diseño: acá
                arriba el recorrido todavía no se contó. */}
            <p className={estilos.bajada}>{carrera.resumen}</p>
          </div>

          <div
            className={`${estilos.foto} ${foto.pendiente ? estilos.pendiente : ""}`}
          >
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
                sizes="(max-width: 60rem) 100vw, 23vw"
                priority
              />
            )}
          </div>
        </div>
      </section>

      {/* ---------- El recorrido ---------- */}
      <section className={estilos.claro}>
        <div className={estilos.ancho}>
          <p className={estilos.rotulo}>El recorrido</p>
          <h2>Cómo se cursa la carrera</h2>
          <p className={estilos.sub}>
            Dos niveles consecutivos. Cada uno tiene sentido por sí solo, y
            juntos forman la carrera completa.
          </p>

          <div className={estilos.anios}>
            {anios.map(({ curso, numero }) => {
              const claves = (clavesEncabezado[curso.slug] ?? []).filter(
                (clave) => imagen(clave).src
              );
              const duracion = valorPublicable(curso.duracion);

              return (
                <div key={curso.slug}>
                  <div
                    className={`${estilos.anio} ${numero === 2 ? estilos.segundo : ""}`}
                  >
                    <span className={estilos.numero}>
                      {String(numero).padStart(2, "0")}
                    </span>
                    <span className={estilos.etiqueta}>Año {numero}</span>
                    <i aria-hidden="true" />
                  </div>

                  <article className={estilos.tarjeta}>
                    <FotosCurso
                      claves={claves.length ? claves : [curso.imagen]}
                      className={estilos.marco}
                      clasePuntos={estilos.puntos}
                      sizes="(max-width: 60rem) 100vw, 27vw"
                      etiqueta={`Fotos del ${curso.nombre}`}
                    />

                    <div className={estilos.cuerpo}>
                      <p className={estilos.meta}>
                        Año {numero} · <b>{duracion}</b>
                      </p>
                      <h3>{curso.nombre}</h3>
                      <p>{curso.resumen}</p>

                      <ul>
                        {curso.destacados.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>

                      {curso.notaModalidad && (
                        <p className={estilos.nota}>
                          {curso.notaModalidad.antes}
                          <b>{curso.notaModalidad.fuerte}</b>
                          {curso.notaModalidad.despues}
                        </p>
                      )}

                      <Link
                        className={estilos.verCurso}
                        href={`/cursos/${curso.slug}`}
                      >
                        Ver el {curso.nombre}
                      </Link>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Lo que incluye ---------- */}
      <section className={estilos.incluye} aria-label="Lo que incluye">
        <ul>
          {INCLUIDO.map(({ texto, icono }) => (
            <li key={texto}>
              <span className={estilos.circulo}>
                <IconoBeneficio nombre={icono} />
              </span>
              <span className={estilos.incluyeTexto}>{texto}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- El programa ---------- */}
      <section className={estilos.claro}>
        <div className={estilos.ancho}>
          <p className={estilos.rotulo}>El programa</p>
          <h2>Todo lo que necesitás saber</h2>

          <div className={estilos.programa}>
            {anios.map(({ curso, numero }) => (
              <div key={curso.slug}>
                {/* `h3` y no `h4`: cuelga del «Todo lo que necesitás
                    saber» de acá arriba, que es un `h2`. Con `h4` el
                    documento saltaba un nivel. */}
                <h3>
                  Año {numero} · <b>{curso.nombre}</b>
                </h3>
                <ol>
                  {curso.temarioBreve.map((tema, i) => (
                    <li key={tema}>
                      <span>
                        {String((curso.temarioDesde ?? 1) + i).padStart(2, "0")}
                      </span>
                      {tema}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          {/* Uno solo y centrado, debajo de las dos columnas: el PDF trae
              los dos temarios, así que dos botones ofrecían lo mismo. */}
          <p className={estilos.pieDelPrograma}>
            <a
              className={estilos.descargar}
              href={temarioPdf.ruta}
              download={temarioPdf.nombre}
            >
              Descargar temario completo
            </a>
          </p>
        </div>
      </section>

      {/* ---------- Cierre ---------- */}
      <section className={estilos.cierre}>
        <div className={estilos.anchoCierre}>
          <h2>Tu próxima fotografía empieza acá</h2>
          <p>
            Contanos qué te interesa y te ayudamos a elegir por dónde empezar.
          </p>
          {hayWhatsApp && (
            <a
              className={estilos.boton}
              href={linkWhatsApp(mensaje)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar por la carrera
            </a>
          )}
        </div>
      </section>

      {trabajos.length > 0 && (
        <AprenderHaciendo
          titulo="Aprender haciendo"
          bajada="Ejercicios realizados por los alumnos de nuestros cursos."
          fotos={trabajos}
          claro
        />
      )}
    </main>
  );
}
