import { notFound } from "next/navigation";
import { documentos, leerTerminos } from "@/lib/terminos";
import { variantes } from "@/content/inscripcion";
import AceptarTerminos from "@/components/forms/AceptarTerminos";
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

  /* A qué inscripción lleva el botón del final. Cada variante declara
     qué documento hay que aceptar, así que el vínculo sale de ahí y no
     de una tabla aparte que después se desincroniza. */
  const variante = variantes.find((v) => v.terminos === slug);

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
      {/*
        Sin bajada escrita acá. Decía «Al inscribirte se te va a pedir
        que las aceptes» y se sacó el 30/12/2026: era texto escrito a
        mano en el componente, que no estaba en ningún `.txt`, así que la
        escuela no tenía forma de cambiarlo ni de saber de dónde salía.

        Lo que va debajo del título sale ahora del archivo: su primera
        línea, si tiene una que no sea un punto numerado. Hoy la usa solo
        el Inicial Avanzado, para aclarar a quién le aplica.

        El orden es el mismo en los tres: LEGALES, el título, el
        destacado si lo hay, y los puntos.
      */}
      <TituloSeccion
        eyebrow="Legales"
        titulo="Términos y Condiciones"
        nivel="h1"
        tamano="grande"
        className={estilos.encabezado}
      />

      {doc.encabezado && <p className={estilos.nota}>{doc.encabezado}</p>}

      {/*
        Los bloques en el orden del archivo, sin saltear ninguno.

        Va en `<div>` y no en `<ol>` porque entre los puntos puede haber
        párrafos sueltos, y una lista ordenada con párrafos adentro no es
        HTML válido. La numeración que se ve es la del archivo, no la que
        cuenta el navegador: si el documento salta del 6 al 8, la página
        muestra 6 y 8.
      */}
      <div className={estilos.puntos}>
        {doc.bloques.map((bloque, indice) =>
          bloque.tipo === "punto" ? (
            <div className={estilos.punto} key={`p-${bloque.numero}-${indice}`}>
              <span className={estilos.numero}>{bloque.numero}</span>
              <p className={estilos.texto}>{bloque.texto}</p>
            </div>
          ) : (
            <p className={estilos.texto} key={`t-${indice}`}>
              {bloque.texto}
            </p>
          )
        )}
      </div>

      {/*
        La declaración de aceptación y el paso al formulario.

        Solo si el documento corresponde a una inscripción. Hoy los tres
        corresponden, pero si algún día se agrega un documento suelto
        —un reglamento interno, por ejemplo— la página se dibuja igual,
        sin el botón, en vez de romperse.
      */}
      {variante && (
        <AceptarTerminos
          hrefInscripcion={`/inscripcion/${variante.slug}`}
          nombreCurso={variante.nombre}
        />
      )}
    </main>
  );
}
