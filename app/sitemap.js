import { site } from "@/content/site";
import { navegacion } from "@/content/navigation";
import { cursos } from "@/content/courses";

/**
 * Sitemap. Nativo del App Router, sin librerías.
 *
 * Quedan fuera a propósito las rutas que no aportan al posicionamiento
 * o que no deben indexarse: /inscripcion (se llega solo por link) y las
 * legales, que se enlazan desde el footer.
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
      url: `${site.url}/director`,
      lastModified: ahora,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
