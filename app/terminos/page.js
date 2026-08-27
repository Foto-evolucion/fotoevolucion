import { leerTodos } from "@/lib/terminos";
import TituloSeccion from "@/components/ui/TituloSeccion";
import estilos from "./terminos.module.css";

/**
 * No es una página pública. Se llega por el enlace que la escuela envía
 * al confirmar una inscripción, o desde el propio flujo de /inscripcion.
 * Por eso no se indexa ni figura en el sitemap ni en el pie.
 */
export const metadata = {
  title: "Términos y Condiciones",
  robots: { index: false, follow: false },
};

export default function PaginaTerminos() {
  const documentos = leerTodos();

  return (
    <section className={`contenedor ${estilos.pagina}`}>
      <TituloSeccion
        eyebrow="Legales"
        titulo="Términos y Condiciones"
        bajada="Condiciones de cursada de cada nivel. Al inscribirte se te va a pedir que las aceptes."
        nivel="h1"
        tamano="grande"
        className={estilos.encabezado}
      />

      <nav className={estilos.indice} aria-label="Índice de documentos">
        {documentos.map((doc) => (
          <a key={doc.slug} className={estilos.indiceEnlace} href={`#${doc.slug}`}>
            {doc.titulo}
          </a>
        ))}
      </nav>

      {documentos.map((doc) => (
        <article key={doc.slug} id={doc.slug} className={estilos.documento}>
          <h2 className={estilos.documentoTitulo}>{doc.titulo}</h2>
          {doc.nota && <p className={estilos.nota}>{doc.nota}</p>}

          <ol className={estilos.puntos}>
            {doc.puntos.map((punto, indice) => (
              <li key={`${doc.slug}-${punto.numero}-${indice}`}>
                <span className={estilos.numero}>{punto.numero}</span>
                <p className={estilos.texto}>{punto.texto}</p>
              </li>
            ))}
          </ol>
        </article>
      ))}
    </section>
  );
}
