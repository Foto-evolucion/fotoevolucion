import { site } from "@/content/site";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // El formulario de inscripción se alcanza solo por link directo.
      disallow: ["/api/", "/inscripcion"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
