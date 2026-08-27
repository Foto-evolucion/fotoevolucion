import { site } from "@/content/site";

export default function robots() {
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
