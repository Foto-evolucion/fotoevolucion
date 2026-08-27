import { site } from "@/content/site";
import { permitirIndexacion } from "@/lib/indexacion";

export default function robots() {
  /* En vista previa se bloquea el sitio entero: es lo que evita que el
     MVP compita en Google con el sitio definitivo. */
  if (!permitirIndexacion) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      /* Inscripción y Términos se alcanzan solo por el enlace que envía
         la escuela: no tiene sentido que Google los rastree. */
      disallow: ["/api/", "/inscripcion", "/terminos"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
