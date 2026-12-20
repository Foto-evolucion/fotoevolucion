import { notFound } from "next/navigation";
import Migas from "@/components/layout/Migas";
import DatosEstructurados from "@/components/DatosEstructurados";
import FotosCurso from "@/components/courses/FotosCurso";
import PanelCurso from "@/components/courses/PanelCurso";
import AprenderHaciendo from "@/components/courses/AprenderHaciendo";
import IconoBeneficio from "@/components/ui/IconoBeneficio";
import { IconoReloj } from "@/components/ui/Iconos";
import { cursos, cursoPorSlug, valorPublicable } from "@/content/courses";
import { horariosVisibles, ETIQUETAS } from "@/content/horarios";
import { clavesMiniGaleria, rotacionFormaciones, imagen } from "@/content/imagenes";
import { temarioPdf } from "@/content/temarios";
import { linkWhatsApp, hayWhatsApp } from "@/lib/whatsapp";
import { site } from "@/content/site";
import { curso as cursoJsonLd } from "@/lib/structured-data";
import estilos from "./curso.module.css";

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
     del resumen y después los datos.

     El punto se saca antes de volver a ponerlo: cuando el resumen es de
     una sola oración no hay ". " por donde cortar, así que el texto viene
     entero y con su punto, y quedaba uno doble. */
  const hastaElPrimerPunto = curso.resumen.split(". ")[0];
  const primeraOracion = hastaElPrimerPunto.endsWith(".")
    ? hastaElPrimerPunto
    : `${hastaElPrimerPunto}.`;
  /* La ubicación va al final y es lo primero que se pierde si la
     descripción se pasa de largo, que es justo lo que no queremos: es la
     parte que compite en las búsquedas por zona. Así que cuando no
     entra, se acorta ella en vez de quedar cortada por Google. */
  const armar = (ubicacion) =>
    [primeraOracion, duracion ? `Duración: ${duracion}.` : "", ubicacion]
      .filter(Boolean)
      .join(" ");

  const conZona = armar("Presencial en Morón, zona oeste.");
  const descripcion = conZona.length <= 155 ? conZona : armar("Presencial en Morón.");

  return {
    title: `${curso.nombre} en Morón`,
    description: descripcion,
    alternates: { canonical: `/cursos/${curso.slug}` },
    openGraph: {
      title: `${curso.nombre} | ${site.nombre}`,
      description: descripcion,
      url: `/cursos/${curso.slug}`,
      /* La imagen va declarada a mano y no la hereda de
         app/opengraph-image.js: declarar un openGraph propio REEMPLAZA al
         de arriba en vez de completarlo, así que estas dos páginas eran
         las únicas del sitio que se compartían sin vista previa. Y son
         las que más se comparten por WhatsApp. */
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

/* Los cinco datos que el diseño muestra como chapas bajo la bajada. Son
   los mismos en los dos cursos. El ícono es el de la diseñadora: va como
   máscara, así que se ve como silueta llena y no como contorno. */
const INCLUIDO = [
  { texto: "Certificación", icono: "certificado" },
  { texto: "Préstamo de equipos", icono: "camara" },
  { texto: "Estudio equipado", icono: "estudio" },
  { texto: "Apuntes propios", icono: "apuntes" },
  { texto: "Acompañante docente", icono: "seguimiento" },
];

/** La lista numerada que llena los dos paneles. */
function ListaNumerada({ items, desde = 1 }) {
  return (
    <ol className={estilos.lista}>
      {items.map((item, i) => (
        <li key={item.clave ?? item.texto}>
          <span className={estilos.orden}>
            {String(desde + i).padStart(2, "0")}
          </span>
          <span>
            {item.rotulo && <b>{item.rotulo}</b>}
            {item.texto}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default async function PaginaCurso({ params }) {
  const { slug } = await params;
  const curso = cursoPorSlug(slug);
  if (!curso) notFound();

  const duracion = valorPublicable(curso.duracion);
  const turnos = horariosVisibles(curso.slug);
  /* Sin turnos cargados, el diseño no dibuja la columna: los dos paneles
     pasan a estar uno debajo del otro y ocupan el ancho entero. Es lo
     que hace la ficha del Profesional. */
  const hayTurnos = turnos.length > 0;

  /* Las cuatro fotos que encabezan, como en el diseño.

     PENDIENTE_CLIENTE: salen de los mismos trabajos que el abanico del
     pie, porque el diseño pide catorce fotos distintas —cuatro arriba y
     diez abajo— y de cada curso hay menos: diez en el Inicial y seis en
     el Profesional. Mientras tanto se repiten cuatro, que es preferible
     a dejar el encabezado vacío. Con fotos propias del encabezado, esto
     se cambia acá y nada más. */
  const fotosArriba = (rotacionFormaciones[curso.slug] ?? [])
    .filter((clave) => imagen(clave).src)
    .slice(0, 4);
  const claves = fotosArriba.length ? fotosArriba : [curso.imagen];

  const trabajos = (clavesMiniGaleria[curso.slug] ?? [])
    .map((clave) => imagen(clave))
    .filter((foto) => foto.src);

  const modalidad = [
    { rotulo: "Modalidad: ", texto: curso.modalidad, clave: "modalidad" },
    { rotulo: "Clases: ", texto: curso.cursada, clave: "clases" },
    duracion && { rotulo: "Duración: ", texto: duracion, clave: "duracion" },
  ].filter(Boolean);

  const paneles = [
    {
      titulo: "Modalidad",
      contenido: (
        <>
          <ListaNumerada items={modalidad} />
          {curso.notaModalidad && (
            <p className={estilos.nota}>
              {curso.notaModalidad.antes}
              <b>{curso.notaModalidad.fuerte}</b>
              {curso.notaModalidad.despues}
            </p>
          )}
        </>
      ),
    },
    {
      titulo: "Temario",
      contenido: (
        <>
          <ListaNumerada
            items={curso.temarioBreve.map((texto) => ({ texto }))}
            desde={curso.temarioDesde ?? 1}
          />
          {/* El detalle completo está en el PDF: son treinta y seis temas
              entre los dos cursos y no entran en un panel. */}
          <a
            className={estilos.descargar}
            href={temarioPdf.ruta}
            download={temarioPdf.nombre}
          >
            Descargar temario completo
          </a>
        </>
      ),
    },
  ];

  /* En la ficha con turnos el temario va primero porque es lo que se
     consulta; sin turnos, el diseño los apila con el temario arriba. */
  const panelesOrdenados = hayTurnos ? paneles : [paneles[1], paneles[0]];

  return (
    <>
      <main className={estilos.pagina}>
        <DatosEstructurados datos={cursoJsonLd(curso)} />
        <Migas
          items={[
            { href: "/cursos" },
            { nombre: curso.nombre, href: `/cursos/${curso.slug}` },
          ]}
        />

        <div className={estilos.encabezado}>
          <div className={estilos.texto}>
            <h1>{curso.nombre}</h1>
            <p className={estilos.subtitulo}>{curso.subtitulo}</p>
            <p className={estilos.bajada}>{curso.resumen}</p>

            {curso.requisito && (
              <p className={estilos.requisito}>
                <b>Requisito:</b> <span>{curso.requisito}</span>
              </p>
            )}

            <ul className={estilos.incluido}>
              {INCLUIDO.map(({ texto, icono }) => (
                <li key={texto}>
                  <IconoBeneficio nombre={icono} className={estilos.icono} />
                  {texto}
                </li>
              ))}
            </ul>
          </div>

          <FotosCurso
            claves={claves}
            promo={curso.promo}
            className={`${estilos.fotoEncabezado} ${curso.fotoConSombra ? estilos.conSombra : ""}`}
            prioritaria
          />
        </div>

        <div className={estilos.datos}>
          {hayTurnos && (
            <ul className={estilos.turnos} aria-label="Turnos disponibles">
              {turnos.map((turno) => {
                const horario = `${turno.desde} a ${turno.hasta}`;
                const etiqueta = turno.mensaje ?? ETIQUETAS[turno.estado];

                return (
                  <li
                    key={`${turno.dia}-${horario}`}
                    className={estilos.turno}
                    data-estado={turno.estado}
                  >
                    <IconoReloj
                      className={estilos.reloj}
                      width={56}
                      height={56}
                      aria-hidden="true"
                    />
                    <div>
                      <span className={estilos.dia}>{turno.dia}</span>
                      <span className={estilos.hora}>{horario}</span>
                    </div>
                    <span className={estilos.cupo}>
                      <i aria-hidden="true" />
                      {etiqueta}
                    </span>
                    {hayWhatsApp && (
                      <a
                        href={linkWhatsApp(
                          `Hola! Estoy interesado/a en el ${curso.nombre}, turno ${turno.dia.toLowerCase()} ${horario}. Necesito información.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        /* Cuatro botones que dicen "Consultar" no se
                           distinguen entre sí para quien los escucha
                           uno detrás de otro: el nombre accesible
                           nombra el turno. */
                        aria-label={`Consultar por el turno del ${turno.dia.toLowerCase()} de ${horario}`}
                      >
                        Consultar
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <PanelCurso paneles={panelesOrdenados} apilado={!hayTurnos} />
        </div>

        <p className={estilos.aviso}>
          La disponibilidad la actualiza la escuela. Consultanos para confirmar
          el cupo del día que te sirva.
        </p>
      </main>

      {trabajos.length > 0 && (
        <AprenderHaciendo
          titulo="Aprender haciendo"
          bajada="Ejercicios realizados por los alumnos de nuestros cursos."
          fotos={trabajos}
        />
      )}
    </>
  );
}
