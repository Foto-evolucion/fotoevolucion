import "@/styles/globals.css";
import { archivo } from "./fuentes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFlotante from "@/components/layout/WhatsAppFlotante";
import VolverArriba from "@/components/layout/VolverArriba";
import { site } from "@/content/site";
import DatosEstructurados from "@/components/DatosEstructurados";
import { escuela } from "@/lib/structured-data";
import { robotsSegunEntorno } from "@/lib/indexacion";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nombre} | Escuela de Fotografía en Castelar`,
    template: `%s | ${site.nombre}`,
  },
  description: site.descripcion,
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.nombre,
    title: `${site.nombre} | Escuela de Fotografía en Castelar`,
    description: site.descripcion,
  },
  /* Apagado por defecto: solo se indexa cuando NEXT_PUBLIC_INDEXAR
     vale "true". Ver lib/indexacion.js */
  robots: robotsSegunEntorno,
};

export const viewport = {
  themeColor: "#262b30",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    /* data-scroll-behavior le avisa a Next que el scroll suave es
       intencional, para que siga desactivándolo en los cambios de ruta. */
    <html
      lang="es-AR"
      className={archivo.variable}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="saltar" href="#contenido">
          Saltar al contenido
        </a>
        <Navbar />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppFlotante />
        <VolverArriba />
        <DatosEstructurados datos={escuela()} />
      </body>
    </html>
  );
}
