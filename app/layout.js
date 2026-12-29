import "@/styles/globals.css";
import { archivo } from "./fuentes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFlotante from "@/components/layout/WhatsAppFlotante";
import VolverArriba from "@/components/layout/VolverArriba";
import AjusteAncla from "@/components/layout/AjusteAncla";
import { site } from "@/content/site";
import DatosEstructurados from "@/components/DatosEstructurados";
import { escuela } from "@/lib/structured-data";
import { robotsSegunEntorno } from "@/lib/indexacion";

/**
 * Las páginas se rehacen, como mucho, una vez por día.
 *
 * Están todas prerenderizadas, que es lo que queremos: se sirven armadas
 * desde el CDN. El problema es que `aniosTrayectoria()` se resuelve al
 * compilar, así que el "35 años" que aparece en la portada, en el pie, en
 * /instituto y en /director queda escrito en el HTML. Sin esto, el 1 de
 * enero de 2027 el sitio seguiría diciendo 35 hasta que alguien lo
 * desplegara de nuevo.
 *
 * No es renderizar en cada visita: la página sigue saliendo del CDN, y
 * recién cuando la copia cumple un día se regenera en segundo plano. La
 * primera visita después de ese plazo recibe igual la versión guardada.
 * O sea que no toca la decisión sobre el CSP explicada en next.config.mjs,
 * que es sobre renderizado por visita.
 *
 * Va en el layout raíz para que alcance a todas las páginas de una: el
 * dato del pie está en todas.
 */
export const revalidate = 86400;

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nombre} | Escuela de Fotografía en Morón`,
    template: `%s | ${site.nombre}`,
  },
  description: site.descripcion,
  /*
    Sin `title` ni `description` propios acá adentro, a propósito.

    Los tenía, y eso hacía que al compartir cualquier página el recuadro
    dijera siempre «Foto Evolución | Escuela de Fotografía en Morón».
    Next hereda el bloque `openGraph` entero cuando la página no lo
    declara, y solo la portada y las de curso lo declaraban: al pasar
    /director o /carrera por WhatsApp se perdía de qué eran.

    Omitiéndolos, Next completa `og:title` y `og:description` con el
    `title` y la `description` de cada página, que ya son los correctos.
  */
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: site.nombre,
  },
  /* Apagado por defecto: solo se indexa cuando NEXT_PUBLIC_INDEXAR
     vale "true". Ver lib/indexacion.js */
  robots: robotsSegunEntorno,
};

export const viewport = {
  /* El fondo de la portada: es lo que pinta la barra del navegador en
     mobile, y tiene que ser el mismo con el que arranca el sitio. */
  themeColor: "#0d1013",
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
        {/*
          Un `div` y no un `main`: el `main` lo pone cada página, que es
          donde empieza su contenido propio. Con los dos, el documento
          tenía un `main` adentro de otro, que no es HTML válido y deja
          a un lector de pantalla sin saber dónde arranca lo importante.

          El `tabIndex` es para que el enlace de salto pueda enfocarlo:
          un `div` no recibe foco por su cuenta.
        */}
        <div id="contenido" tabIndex={-1}>
          {children}
        </div>
        <AjusteAncla />
        <Footer />
        <WhatsAppFlotante />
        <VolverArriba />
        <DatosEstructurados datos={escuela()} />
      </body>
    </html>
  );
}
