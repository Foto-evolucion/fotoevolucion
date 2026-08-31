import { site } from "@/content/site";
import { navegacion } from "@/content/navigation";
import { cursos } from "@/content/courses";

/**
 * Sitemap. Nativo del App Router, sin librerías.
 *
 * Quedan fuera a propósito las rutas privadas: /inscripcion y /terminos
 * se alcanzan solo por el enlace que envía la escuela, y las legales se
 * enlazan desde el pie.
 */
export default function sitemap() {
  const ahora = new Date();

  const principales = navegacion.map(({ href }) => ({
    url: `${site.url}${href === "/" ? "" : href}`,
    lastModified: ahora,
    changeFrequency: href === "/" ? "weekly" : "monthly",
    priority: href === "/" ? 1 : 0.8,
  }));

  const paginasCurso = cursos.map((curso) => ({
    url: `${site.url}/cursos/${curso.slug}`,
    lastModified: ahora,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [
    ...principales,
    ...paginasCurso,
    {
      url: `${site.url}/preguntas-frecuentes`,
      lastModified: ahora,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${site.url}/director`,
      lastModified: ahora,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    /* La politica si va: cuelga del pie de todas las paginas y se indexa.
       Los terminos no, que se alcanzan solo por el enlace de la escuela. */
    {
      url: `${site.url}/politica-de-privacidad`,
      lastModified: ahora,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
