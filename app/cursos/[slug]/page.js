import { notFound } from "next/navigation";
import Link from "next/link";
import Figura from "@/components/ui/Figura";
import FiguraRotativa from "@/components/ui/FiguraRotativa";
import Boton from "@/components/ui/Boton";
import Reveal from "@/components/ui/Reveal";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Beneficios from "@/components/sections/Beneficios";
import FranjaCTA from "@/components/sections/FranjaCTA";
import TablaHorarios from "@/components/courses/TablaHorarios";
import MiniGaleria from "@/components/courses/MiniGaleria";
import { cursos, cursoPorSlug, valorPublicable } from "@/content/courses";
import { horariosVisibles } from "@/content/horarios";
import {
  clavesMiniGaleria,
  rotacionFormaciones,
  imagen,
  SEGUNDOS_FORMACION,
} from "@/content/imagenes";
import { beneficios } from "@/content/beneficios";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import { site } from "@/content/site";
import DatosEstructurados from "@/components/DatosEstructurados";
import { curso as cursoJsonLd } from "@/lib/structured-data";
import { contarTemas } from "@/content/temarios";
import estilos from "./curso.module.css";
import Migas from "@/components/layout/Migas";

/** Genera las páginas de curso en el build: se sirven como estáticas. */
export function generateStaticParams() {
  return cursos.map((curso) => ({ slug: curso.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const curso = cursoPorSlug(slug);
  if (!curso) return {};

  const duracion = valorPublicable(curso.duracion);

  /* Google recorta la descripción cerca de los 155 caracteres. Antes se
     concatenaba el resumen entero y quedaban 224: la frase que importa
     —dónde y cuánto dura— se cortaba justo. Ahora va la primera oración
     del resumen y después los datos. */
  const primeraOracion = curso.resumen.split(". ")[0] + ".";
  const descripcion = [
    primeraOracion,
    duracion ? `Duración: ${duracion}.` : "",
    "Presencial en Castelar, zona oeste del Gran Buenos Aires.",
  ]
    .filter(Boolean)
    .join(" ");

  return {
    title: `${curso.nombre} en Castelar`,
    description: descripcion,
    alternates: { canonical: `/cursos/${curso.slug}` },
    openGraph: {
      title: `${curso.nombre} | ${site.nombre}`,
      description: descripcion,
      url: `/cursos/${curso.slug}`,
      /* La imagen va declarada a mano y no la hereda de app/opengraph-image.js.

         Declarar un openGraph propio REEMPLAZA al de arriba en vez de
         completarlo, asi que estas dos paginas eran las unicas del sitio
         que se compartian sin vista previa. Y son las que mas se
         comparten por WhatsApp.

         Cuando lleguen las fotos de cada curso, esto pasa a ser la foto
         del curso en vez de la generica. Ver content/imagenes.js. */
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${curso.nombre} — ${site.nombre}`,
        },
      ],
    },
  };
}

export default async function PaginaCurso({ params }) {
  const { slug } = await params;
  const curso = cursoPorSlug(slug);
  if (!curso) notFound();

  const duracion = valorPublicable(curso.duracion);
  const filas = horariosVisibles(curso.slug);
  const tieneTemario = curso.temario.length > 0;

  /* La certificación cierra en oscuro solo si antes hubo una sección
     clara que la separe. Cuando un curso todavía no tiene horarios
     cargados esa sección no se dibuja, y sin esto la certificación
     quedaría pegada a la mini galería: dos franjas oscuras seguidas. */
  const hayHorarios = filas.length > 0;
  const mini = clavesMiniGaleria[curso.slug] ?? [];

  /* La card del encabezado rota entre los trabajos del curso, igual que
     los bloques de la portada. */
  const rotativas = (rotacionFormaciones[curso.slug] ?? [])
    .map((clave) => imagen(clave))
    .filter((foto) => foto.src);

  return (
    <>
      <DatosEstructurados datos={cursoJsonLd(curso)} />

      {/* ---------- Hero ---------- */}
      <section className={`contenedor ${estilos.hero}`}>
        <div className={estilos.heroTexto}>
          <Migas
            visible
            items={[
              { href: "/cursos" },
              { nombre: curso.nombre, href: `/cursos/${curso.slug}` },
            ]}
          />

          {/* Acá iba una línea con duración, cursada y modalidad. Se
              quitó: son los mismos tres datos que la ficha de abajo
              muestra con su etiqueta, donde se leen mejor. */}

          <h1 className={estilos.titulo}>{curso.nombre}</h1>
          <p className={estilos.subtitulo}>{curso.subtitulo}</p>
          <p className={estilos.descripcion}>{curso.descripcion}</p>

          <dl className={estilos.ficha}>
            <div>
              <dt>Duración</dt>
              <dd>
                {duracion}
                {curso.duracionNota && (
                  <span className={estilos.fichaNota}>
                    {curso.duracionNota}
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt>Cursada</dt>
              <dd>{curso.cursada}</dd>
            </div>
            <div>
              <dt>Modalidad</dt>
              <dd>{curso.modalidad}</dd>
            </div>
          </dl>

          {curso.requisito && (
            <p className={estilos.requisito}>
              <strong>Requisito:</strong> {curso.requisito}
            </p>
          )}

          <div className={estilos.acciones}>
            <Boton
              href={linkWhatsApp(mensajes.curso(curso.nombre))}
              tamano="grande"
            >
              Consultar por WhatsApp
            </Boton>
          </div>
        </div>

        {/* Sin clase: la columna la da el grid de `.hero` por posición, y
            el aspecto de la foto lo trae `Figura`. Mismo envoltorio que el
            hero de /carrera. */}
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
              clave={curso.imagen}
              prioritaria
              sizes="(max-width: 64rem) 100vw, 42vw"
            />
          )}
        </div>
      </section>

      {/* ---------- Lo que incluye la cursada ----------
          Va acá arriba, antes del temario: es lo que responde "¿qué me
          llevo además de las clases?", y más abajo se lo perdía quien no
          scrolleaba. El préstamo de equipos es de los argumentos más
          fuertes que tienen.

          Fondo oscuro y disposición de bento, igual que en la portada:
          además de verse mejor, corta entre el encabezado y el temario. */}
      <section className={estilos.franjaOscura} data-tono="oscuro">
        <div className="contenedor">
          <TituloSeccion
            eyebrow="Incluido en la cursada"
            titulo="Mucho más que una clase"
            bajada="Nuestra propuesta incluye lo necesario para que tu única preocupación sea aprender."
            className={estilos.tituloSuelto}
          />
          <Beneficios items={beneficios} />
        </div>
      </section>

      {/* ---------- Temario ---------- */}
      {tieneTemario && (
        <section className={`contenedor ${estilos.seccion}`}>
          <div className={estilos.temarioGrilla}>
            <TituloSeccion
              titulo="¿Qué vas a aprender?"
              bajada={`${curso.temarioResumen}, en ${contarTemas(
                curso.temario
              )} temas.`}
            />

            {/* Agrupado en bloques y no como lista corrida: son treinta
                temas en el Inicial y veinte en el Profesional, y de
                corrido no hay quien los lea. */}
            <div className={estilos.temario}>
              {curso.temario.map((grupo, indiceGrupo) => (
                <Reveal key={grupo.bloque} demora={indiceGrupo * 50}>
                  {/* <details> nativo, igual que en las preguntas
                      frecuentes: abre y cierra sin JavaScript, anda con
                      teclado, y el navegador lo expande solo al buscar
                      texto dentro de la página. El contenido queda en el
                      HTML aunque esté cerrado, así que los buscadores lo
                      leen igual.

                      Todos cerrados: la gracia es que las cinco filas se
                      lean de un vistazo y cada quien abra la que le
                      interese. */}
                  <details className={estilos.bloque}>
                    <summary className={estilos.bloqueTitulo}>
                      <span className={estilos.bloqueNumero}>
                        {indiceGrupo + 1}/{curso.temario.length}
                      </span>
                      <h3 className={estilos.bloqueNombre}>{grupo.bloque}</h3>
                      <span className={estilos.flecha} aria-hidden="true" />
                    </summary>

                    <ul className={estilos.temas}>
                      {grupo.temas.map((item) => (
                        <li key={item.tema}>
                          <h4 className={estilos.tema}>{item.tema}</h4>
                          <p className={estilos.temaDetalle}>{item.detalle}</p>
                        </li>
                      ))}
                    </ul>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <MiniGaleria claves={mini} />

      {/* ---------- Días y horarios ----------
        La sección va siempre, tenga o no la tabla cargada.

        Antes aparecía solo si el curso tenía horarios, y eso arrastraba dos
        problemas: las dos fichas quedaban con estructuras distintas, y el
        fondo de Certificación —que alternaba con lo que tuviera encima—
        cambiaba de una a la otra. Peor todavía, ese fondo dependía de un
        dato que falta: el día que lleguen los horarios del Profesional, la
        página se habría dado vuelta sola.

        Con la sección siempre presente, las dos fichas se ven iguales y lo
        único que cambia cuando llegue el dato es esta tabla.
      */}
      <section className={`contenedor ${estilos.seccion}`}>
        <div className={estilos.horarios}>
          <TituloSeccion
            eyebrow="Cursada"
            titulo="Días y horarios"
            bajada={
              hayHorarios
                ? "La disponibilidad la actualiza la escuela. Consultanos para confirmar el cupo del día que te sirva."
                : "Estamos confirmando los días de la próxima camada. Escribinos y te pasamos las opciones."
            }
            alineado="centro"
          />

          {hayHorarios ? (
            <TablaHorarios filas={filas} />
          ) : (
            /* PENDIENTE_CLIENTE: los días del Curso Profesional. Va un
               aviso marcado y no una tabla vacía, para que el hueco se vea
               en la maqueta en lugar de pasar desapercibido. Es el mismo
               criterio que usan los huecos de imagen. */
            <p className={estilos.horariosPendiente}>
              Pendiente: faltan los días y horarios de este curso
            </p>
          )}

          <div className={estilos.horariosCta}>
            <Boton
              href={linkWhatsApp(mensajes.inscripcion(curso.nombre))}
              tamano="grande"
            >
              Consultar disponibilidad
            </Boton>
          </div>
        </div>
      </section>

      {/* ---------- Certificación ---------- */}
      {curso.certificacion && (
        <section className={estilos.franjaOscura} data-tono="oscuro">
          <div className={`contenedor ${estilos.certificacion}`}>
            <TituloSeccion eyebrow="Al finalizar" titulo="Certificación" />
            <p className={estilos.certificacionTexto}>{curso.certificacion}</p>
            {/* Sin enlace a /terminos: los Términos no son públicos. Se
                leen dentro del flujo de inscripción, desde el enlace que
                envía la escuela al confirmar el interés. */}
            <p className={estilos.legal}>
              Las condiciones completas de cursada se entregan al momento de
              la inscripción.
            </p>
          </div>
        </section>
      )}

      <FranjaCTA
        tono="claro"
        bajada="Consultanos por el día y horario que te sirva y te confirmamos el cupo."
        mensaje={mensajes.inscripcion(curso.nombre)}
        etiqueta="Quiero inscribirme"
      />
    </>
  );
}
