import Link from "next/link";
import PreguntasFrecuentes from "@/components/sections/PreguntasFrecuentes";
import DatosEstructurados from "@/components/DatosEstructurados";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { faq, migas } from "@/lib/structured-data";
import { site } from "@/content/site";
import estilos from "./preguntas.module.css";
import { mensajes } from "@/lib/whatsapp";
import Migas from "@/components/layout/Migas";

/**
 * Preguntas frecuentes.
 *
 * Tiene página propia porque responde a búsquedas distintas de las de
 * /cursos: quien busca "curso de fotografía en Castelar" y quien busca
 * "¿hace falta cámara para estudiar fotografía?" están en momentos
 * diferentes. Con una sola página, /cursos competía consigo misma.
 *
 * El FAQPage de los datos estructurados vive acá y solo acá: declararlo
 * en dos páginas cuenta como contenido duplicado. En /cursos quedó un
 * resumen sin marcado que enlaza hasta acá.
 */
export const metadata = {
  title: "Preguntas frecuentes sobre los cursos",
  description:
    "Dudas habituales antes de estudiar fotografía: si hace falta cámara propia, cuánto duran los cursos, qué certificado se recibe y cómo inscribirse.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

export default function PaginaPreguntas() {
  return (
    <>
      <DatosEstructurados datos={faq()} />
      <DatosEstructurados
        datos={migas([
          { nombre: "Inicio", href: "/" },
          { nombre: "Preguntas frecuentes", href: "/preguntas-frecuentes" },
        ])}
      />

      {/* El encabezado va DENTRO de la franja oscura, igual que en
          /cursos: antes vivía afuera sobre fondo claro y las dos
          secciones de preguntas se veían distintas. Además dejaba la
          franja arrancando con 128px vacíos. */}
      <section className={estilos.franjaOscura} data-tono="oscuro">
        <PreguntasFrecuentes
          bajada="Las dudas que más nos llegan de quienes están por empezar a estudiar fotografía. Si la tuya no está acá, escribinos y te la respondemos."
          nivelTitulo="h1"
          tamanoTitulo="grande"
          grupo="faq-completa"
          sinRelleno
        />
      </section>

      <section className={`contenedor ${estilos.cierre}`}>
        <Migas items={[{ nombre: "Preguntas frecuentes", href: "/preguntas-frecuentes" }]} />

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
      </section>

      <FranjaCTA
        mensaje={mensajes.cierreFaq}
        titulo="¿Empezamos?"
        tono="claro"
        bajada="Si tu duda no estaba en la lista, escribinos y te la respondemos."
        etiqueta="Consultar por WhatsApp"
      />
    </>
  );
}
