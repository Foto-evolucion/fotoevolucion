import Link from "next/link";
import Mail from "@/components/ui/Mail";
import { site, emailPartes } from "@/content/site";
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
 * hace hoy, pero conviene que lo revise un asesor legal antes de
 * publicarlo. Faltan además dos datos que debería incluir: la razón
 * social y el CUIT del responsable, y la casilla a la que dirigir los
 * pedidos de acceso o baja de datos.
 *
 * Si en algún momento se guardan los datos en una base propia, o se suma
 * analítica, este texto deja de ser exacto y hay que actualizarlo.
 */
export default function PaginaPrivacidad() {
  const emailCargado = site.email && !site.email.startsWith("PENDIENTE");
  const { direccion } = site;

  const contacto = emailCargado ? (
    <Mail {...emailPartes} />
  ) : (
    <Link href="/contacto">los canales de contacto del sitio</Link>
  );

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
        <p className={estilos.entrada}>
          Esta política explica qué datos personales recibe Foto Evolución a
          través de este sitio, para qué se usan y qué podés pedirnos sobre
          ellos. Está redactada en términos de la Ley 25.326 de Protección de
          los Datos Personales de la República Argentina.
        </p>

        <h2>Quién trata tus datos</h2>
        <p>
          El responsable es <strong>{site.nombre}</strong>, con domicilio en{" "}
          {direccion.calle}, {direccion.localidad}, provincia de{" "}
          {direccion.provincia}.
        </p>

        <h2>Qué datos pedimos y cuándo</h2>
        <p>Hay dos momentos distintos en los que el sitio recoge datos.</p>

        <h3>Formulario de contacto</h3>
        <p>
          Pide nombre, apellido, email, teléfono y el mensaje que quieras
          dejarnos. Son los datos mínimos para poder responderte.
        </p>

        <h3>Formulario de inscripción</h3>
        <p>
          Se completa desde un enlace privado que enviamos por WhatsApp, y solo
          después de que aceptes los Términos y Condiciones del curso. Pide
          nombre, apellido, <strong>DNI</strong>,{" "}
          <strong>fecha de nacimiento</strong>, celular, email y el día y
          horario de cursada elegidos.
        </p>
        <p>
          El DNI y la fecha de nacimiento se solicitan porque son necesarios
          para inscribirte formalmente y emitir el certificado o diploma al
          finalizar el curso. Junto con esos datos queda registrada la
          constancia de que aceptaste las condiciones de cursada, con la fecha
          y hora exactas.
        </p>

        <h2>Para qué los usamos</h2>
        <p>
          Únicamente para responder tu consulta y para gestionar tu inscripción
          y tu cursada. No los usamos con fines publicitarios, no los cedemos
          ni los vendemos a terceros, y no tomamos decisiones automatizadas a
          partir de ellos.
        </p>

        <h2>Dónde quedan</h2>
        <p>
          Los formularios llegan por correo electrónico a la casilla
          institucional de la escuela. <strong>Este sitio no guarda tus datos
          en ninguna base de datos</strong> ni los conserva en el servidor
          después de enviarlos: se transmiten y se descartan.
        </p>
        <p>
          Para el envío de esos correos usamos un proveedor de servicios de
          email, que procesa los datos exclusivamente para entregarlos y no
          está autorizado a usarlos para ningún otro fin.
        </p>
        <p>
          Los datos de inscripción se conservan mientras dure tu vínculo con la
          escuela y durante el plazo que exijan las obligaciones legales,
          contables e impositivas aplicables.
        </p>

        <h2>Menores de edad</h2>
        <p>
          Si sos menor de 18 años, la inscripción debe hacerla o autorizarla tu
          madre, padre o tutor, que es quien presta el consentimiento sobre el
          tratamiento de tus datos.
        </p>

        <h2>Fotografías de alumnos</h2>
        <p>
          Los Términos y Condiciones de cada curso incluyen una autorización
          para publicar en el sitio y en las redes de la escuela las fotos
          realizadas durante la cursada y las imágenes de backstage donde
          aparezcan alumnos. Podés revocar esa autorización en cualquier
          momento escribiéndonos, y retiraremos las imágenes en las que
          aparezcas.
        </p>

        <h2>Servicios de terceros</h2>
        <p>
          Las páginas de contacto y de instituto muestran un mapa provisto
          por Google Maps, que puede recoger datos según sus propias
            políticas. El mapa se carga recién cuando llegás a esa parte de la
            página, no antes. El botón de WhatsApp
          te lleva a esa aplicación, que también tiene las suyas. Fuera de eso,
          el sitio <strong>no utiliza cookies de seguimiento, publicidad ni
          herramientas de analítica</strong>.
        </p>

        <h2>Seguridad</h2>
        <p>
          El sitio se sirve cifrado por HTTPS y los formularios se validan
          también del lado del servidor. Aun así, ningún medio de transmisión
          por internet es completamente infalible, de modo que no podemos
          garantizar una seguridad absoluta.
        </p>

        <h2>Tus derechos</h2>
        <p>
          Podés pedirnos en cualquier momento acceder a los datos que tenemos
          sobre vos, rectificarlos si están mal, actualizarlos o solicitar su
          supresión. Alcanza con escribirnos a {contacto}.
        </p>
        <p>
          El titular de los datos tiene derecho a ejercer el derecho de acceso
          en forma gratuita a intervalos no menores a seis meses, salvo que
          acredite un interés legítimo, conforme el artículo 14, inciso 3 de la
          Ley 25.326.
        </p>
        <p>
          La <strong>Agencia de Acceso a la Información Pública</strong>, en su
          carácter de órgano de control de la Ley 25.326, tiene la atribución
          de atender las denuncias y reclamos que interpongan quienes resulten
          afectados en sus derechos por incumplimiento de las normas vigentes
          en materia de protección de datos personales.
        </p>

        <h2>Cambios en esta política</h2>
        <p>
          Si cambiamos la forma en que tratamos los datos, actualizaremos este
          texto. Te recomendamos revisarlo cada tanto.
        </p>
      </div>
    </section>
  );
}
