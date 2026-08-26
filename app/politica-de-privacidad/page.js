import { site } from "@/content/site";
import TituloSeccion from "@/components/ui/TituloSeccion";
import estilos from "./privacidad.module.css";

export const metadata = {
  title: "Política de Privacidad",
  description:
    "Cómo Foto Evolución trata los datos personales que se envían a través del sitio.",
  alternates: { canonical: "/politica-de-privacidad" },
};

/**
 * PENDIENTE_CLIENTE — este texto describe con exactitud lo que el sitio
 * hace hoy, pero conviene que lo revise un asesor legal antes de publicar,
 * sobre todo si más adelante se guardan datos de inscripción.
 */
export default function PaginaPrivacidad() {
  const emailCargado = site.email && !site.email.startsWith("PENDIENTE");

  return (
    <section className={`contenedor ${estilos.pagina}`}>
      <TituloSeccion
        eyebrow="Legales"
        titulo="Política de Privacidad"
        nivel="h1"
        tamano="grande"
        className={estilos.encabezado}
      />

      <div className={estilos.texto}>
        <h2>Qué datos pedimos</h2>
        <p>
          El formulario de contacto de este sitio solicita nombre, apellido,
          email, teléfono y el mensaje que quieras dejarnos. Son los datos
          mínimos necesarios para poder responderte.
        </p>

        <h2>Para qué los usamos</h2>
        <p>
          Únicamente para responder tu consulta y darte información sobre los
          cursos. No los usamos para publicidad, no los cedemos ni los vendemos
          a terceros.
        </p>

        <h2>Dónde quedan</h2>
        <p>
          Las consultas llegan por correo electrónico a la casilla de la
          escuela. Este sitio no guarda tus datos en ninguna base de datos ni
          los conserva en el servidor después de enviarlos.
        </p>

        <h2>Cookies</h2>
        <p>
          El sitio no utiliza cookies de seguimiento ni herramientas de
          analítica publicitaria. El mapa de la página de contacto lo provee
          Google Maps, que puede aplicar sus propias políticas.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Podés pedirnos en cualquier momento que accedamos, rectifiquemos o
          eliminemos los datos que nos hayas enviado. Alcanza con escribirnos
          {emailCargado ? " a " : " por los canales de contacto del sitio."}
          {emailCargado && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {emailCargado ? "." : ""}
        </p>
        <p>
          La Agencia de Acceso a la Información Pública, órgano de control de
          la Ley 25.326 de Protección de los Datos Personales, atiende las
          denuncias y reclamos de quienes consideren afectados sus derechos.
        </p>

        <h2>Menores de edad</h2>
        <p>
          Si sos menor de 18 años, pedile a tu madre, padre o tutor que se
          comunique con nosotros en tu nombre.
        </p>
      </div>
    </section>
  );
}
