import { notFound } from "next/navigation";
import { documentos, leerTerminos } from "@/lib/terminos";
import TituloSeccion from "@/components/ui/TituloSeccion";
import estilos from "./terminos.module.css";

/**
 * Los Términos y Condiciones de un curso, cada uno en su propia página.
 *
 * **Son tres páginas sueltas y no se enlazan entre sí.** Antes eran una
 * sola con los tres documentos uno abajo del otro y un índice de anclas
 * arriba, y eso tenía dos problemas: quien abría el enlace de su curso
 * se encontraba con las condiciones de los otros dos, y desde ahí podía
 * entrar a cualquiera. Lo que se acepta al inscribirse es un documento,
 * no un compendio.
 *
 * Por eso acá no hay índice, ni enlaces al resto, ni nada que lleve de
 * un documento a otro. Se llega por el enlace directo y punto.
 *
 * No son páginas públicas: no se indexan, no están en el sitemap y no
 * cuelgan del pie. Se llega por el enlace que manda la escuela o desde
 * el flujo de /inscripcion, que además muestra los puntos adentro del
 * propio formulario.
 */

/* Las tres se generan en el build. Cualquier otra dirección da 404, que
   es lo que corresponde: no hay más documentos que estos. */
export function generateStaticParams() {
  return documentos.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = documentos.find((d) => d.slug === slug);
  if (!doc) return {};

  return {
    title: `Términos y Condiciones — ${doc.titulo}`,
    robots: { index: false, follow: false },
  };
}

export default async function PaginaTerminos({ params }) {
  const { slug } = await params;
  const doc = leerTerminos(slug);
  if (!doc) notFound();

  return (
    <main className={`contenedor ${estilos.pagina}`}>
      {/*
        El título va pelado: «Términos y Condiciones», sin el nombre del
        curso. Lo pidió el usuario el 30/12/2026.

        A quien abre el enlace no hace falta aclararle de qué curso son:
        llega acá desde su propia inscripción. El nombre del curso sí va
        en el título de la pestaña, que no se ve en la página y sirve
        para no tener tres pestañas iguales.
      */}
      <TituloSeccion
        eyebrow="Legales"
        titulo="Términos y Condiciones"
        bajada="Al inscribirte se te va a pedir que las aceptes."
        nivel="h1"
        tamano="grande"
        className={estilos.encabezado}
      />

      {doc.nota && <p className={estilos.nota}>{doc.nota}</p>}

      <ol className={estilos.puntos}>
        {doc.puntos.map((punto, indice) => (
          <li key={`${punto.numero}-${indice}`}>
            <span className={estilos.numero}>{punto.numero}</span>
            <p className={estilos.texto}>{punto.texto}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
