import Link from "next/link";
import Mail from "@/components/ui/Mail";
import { navegacion, legales, secundarios } from "@/content/navigation";
import {
  site,
  aniosTrayectoria,
  comoLlegar,
  emailPartes,
} from "@/content/site";
import { linkWhatsApp, mensajes, hayWhatsApp } from "@/lib/whatsapp";
import {
  IconoWhatsApp,
  IconoUbicacion,
  IconoMail,
  IconoInstagram,
  IconoFacebook,
  IconoYouTube,
} from "@/components/ui/Iconos";
import Logo from "./Logo";
import estilos from "./Footer.module.css";
import EnlaceWhatsAppPie from "./EnlaceWhatsAppPie";

/**
 * Footer único para todas las rutas.
 *
 * Los bocetos tenían cuatro versiones distintas (completa en Home,
 * reducida en Cursos, y una línea suelta en las otras tres). Queda la
 * completa en todas: es la que aporta enlaces internos.
 *
 * El bloque de newsletter del boceto no está: quedó fuera del alcance
 * de la Etapa 1 por necesitar proveedor de email y gestión de bajas.
 */

/** Cada red con su ícono y su nombre para lectores de pantalla. */
const REDES = {
  instagram: { Icono: IconoInstagram, etiqueta: "Instagram" },
  facebook: { Icono: IconoFacebook, etiqueta: "Facebook" },
  youtube: { Icono: IconoYouTube, etiqueta: "YouTube" },
};

export default function Footer() {
  const anio = new Date().getFullYear();
  const { direccion, atencion, redes, email } = site;

  const redesActivas = Object.entries(redes).filter(([, url]) => url);
  const emailCargado = email && !email.startsWith("PENDIENTE");
  const calleCargada = direccion.calle && !direccion.calle.startsWith("PENDIENTE");

  return (
    <footer className={estilos.footer} data-tono="oscuro">
      <div className="contenedor">
        <div className={estilos.grilla}>
          <div className={estilos.marca}>
            <Logo variante="letras" alto={38} />
            <p className={estilos.bajada}>
              Un espacio dedicado a la enseñanza del maravilloso mundo de la
              fotografía. {aniosTrayectoria()} años enseñando a mirar.
            </p>
          </div>

          <nav className={estilos.columna} aria-label="Navegación del pie">
            <h2 className={estilos.titulo}>Navegación</h2>
            <ul className={estilos.lista}>
              {[...navegacion.filter(({ href }) => href !== "/"), ...secundarios].map(
                ({ href, etiqueta }) => (
                  <li key={href}>
                    <Link className={estilos.enlace} href={href}>
                      {etiqueta}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className={estilos.columna}>
            <h2 className={estilos.titulo}>Contacto</h2>
            <ul className={estilos.lista}>
              {hayWhatsApp && (
                <li>
                  {/* Componente aparte porque necesita leer la ruta para
                      armar el mensaje, y el pie es de servidor. */}
                  <EnlaceWhatsAppPie className={estilos.enlaceIcono} />
                </li>
              )}
              {emailCargado && (
                <li>
                  <Mail {...emailPartes} className={estilos.enlaceIcono}>
                    <IconoMail size={17} />
                  </Mail>
                </li>
              )}
              <li>
                {/* Abre Google Maps y no /contacto: quien toca una
                    dirección quiere ver dónde queda o cómo llegar, no
                    ir a un formulario. /contacto sigue en la columna
                    de navegación y en la navbar. */}
                <a
                  className={estilos.enlaceIcono}
                  href={comoLlegar()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconoUbicacion size={17} />
                  {calleCargada
                    ? `${direccion.calle}, ${direccion.localidad}`
                    : `${direccion.localidad}, ${direccion.provincia}`}
                </a>
              </li>
            </ul>
            {direccion.accesibilidad && (
              <p className={estilos.nota}>{direccion.accesibilidad}</p>
            )}
          </div>

          <div className={estilos.columna}>
            <h2 className={estilos.titulo}>Atención</h2>
            <p className={estilos.horario}>
              {atencion.dias}
              <br />
              <strong>{atencion.horario}</strong>
            </p>
            <p className={estilos.nota}>{atencion.nota}</p>

            {redesActivas.length > 0 && (
              <ul className={estilos.redes}>
                {redesActivas.map(([nombre, url]) => {
                  const { Icono, etiqueta } = REDES[nombre] ?? {};
                  if (!Icono) return null;

                  return (
                    <li key={nombre}>
                      <a
                        className={estilos.red}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${site.nombre} en ${etiqueta}`}
                      >
                        <Icono size={19} />
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className={estilos.legal}>
          <p>
            © {anio} {site.nombre}. {direccion.localidad},{" "}
            {direccion.provincia}.
          </p>
          <ul className={estilos.legales}>
            {legales.map(({ href, etiqueta }) => (
              <li key={href}>
                <Link className={estilos.enlace} href={href}>
                  {etiqueta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
