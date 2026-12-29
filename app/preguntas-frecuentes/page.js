import Link from "next/link";
import PreguntasFrecuentes from "@/components/sections/PreguntasFrecuentes";
import DatosEstructurados from "@/components/DatosEstructurados";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { faq } from "@/lib/structured-data";
import { site } from "@/content/site";
import estilos from "./preguntas.module.css";
import { mensajes } from "@/lib/whatsapp";
import Migas from "@/components/layout/Migas";

/**
 * Preguntas frecuentes.
 *
 * Tiene página propia porque responde a búsquedas distintas de las de
 * /cursos: quien busca "curso de fotografía en Morón" y quien busca
 * "¿hace falta cámara para estudiar fotografía?" están en momentos
 * diferentes. Con una sola página, /cursos competía consigo misma.
 *
 * El FAQPage de los datos estructurados vive acá y solo acá: declararlo
 * en dos páginas cuenta como contenido duplicado. En /cursos quedó un
 * resumen sin marcado que enlaza hasta acá.
 *
 * El rastro de navegación lo emite `<Migas>`, abajo, como en todas las
 * páginas. Acá arriba había además una llamada suelta a `migas()` que
 * publicaba un segundo BreadcrumbList, y encima incompleto: el tramo
 * final iba sin nombre, que es un campo obligatorio. Se sacó.
 */
export const metadata = {
  title: "Preguntas frecuentes sobre los cursos",
  description:
    "Dudas habituales antes de aprender fotografía: si hace falta cámara propia, cuánto duran los cursos, qué certificado se recibe y cómo inscribirse.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

export default function PaginaPreguntas() {
  return (
    <main>
      <DatosEstructurados datos={faq()} />

      {/* El encabezado va DENTRO de la franja oscura, igual que en
          /cursos: antes vivía afuera sobre fondo claro y las dos
          secciones de preguntas se veían distintas. Además dejaba la
          franja arrancando con 128px vacíos. */}
      <section className={estilos.franjaOscura}>
        <PreguntasFrecuentes
          bajada="Las dudas que más nos llegan de quienes están por empezar a aprender fotografía. Si la tuya no está acá, escribinos y te la respondemos."
          nivelTitulo="h1"
          tamanoTitulo="grande"
          grupo="faq-completa"
          sinRelleno
        />
      </section>

      {/* En claro, para que la página no sea un solo bloque oscuro de
          punta a punta: entre las preguntas y el cierre no había ningún
          corte. Con `data-tono` el texto de adentro se da vuelta solo. */}
      <section className={estilos.franjaClara} data-tono="claro">
        <div className={`contenedor ${estilos.cierre}`}>
          <Migas items={[{ href: "/preguntas-frecuentes" }]} />

          <h2 className={estilos.cierreTitulo}>¿Te quedó alguna duda?</h2>
          <p className={estilos.cierreTexto}>
            Escribinos por WhatsApp y te respondemos. También podés ver el
            detalle de cada formación en{" "}
            <Link className={estilos.enlace} href="/cursos">
              nuestros cursos
            </Link>{" "}
            o pasar por la escuela: estamos en {site.direccion.calle},{" "}
            {site.direccion.localidad}, de {site.atencion.dias.toLowerCase()} de{" "}
            {site.atencion.horario}.
          </p>
        </div>
      </section>

      <FranjaCTA
        mensaje={mensajes.cierreFaq}
        tono="claro"
        bajada="Si tu duda no estaba en la lista, escribinos y te la respondemos."
        etiqueta="Consultar por WhatsApp"
      />
    </main>
  );
}
