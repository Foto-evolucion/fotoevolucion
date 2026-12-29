import Link from "next/link";
import Mail from "@/components/ui/Mail";
import { navegacion, legales, secundarios } from "@/content/navigation";
import {
  site,
  aniosTrayectoria,
  comoLlegar,
  emailPartes,
} from "@/content/site";
import { hayWhatsApp } from "@/lib/whatsapp";
import {
  IconoUbicacion,
  IconoMail,
  IconoInstagram,
  IconoFacebook,
  IconoYouTube,
} from "@/components/ui/Iconos";
import MapaUbicacion from "@/components/media/MapaUbicacion";
import Logo from "./Logo";
import estilos from "./Footer.module.css";
import EnlaceWhatsAppPie from "./EnlaceWhatsAppPie";
import MarcoPie from "./MarcoPie";

/**
 * Footer único para todas las rutas.
 *
 * Cuatro columnas, como en el diseño nuevo: la marca con las redes, la
 * navegación, los datos de contacto con el horario debajo, y el mapa.
 *
 * Es oscuro siempre, también sobre /contacto, que es la única página
 * clara. No necesita marcarlo: está fuera del contenido de la página, así
 * que lee los roles de color de la raíz, que son los oscuros.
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
  const calleCargada =
    direccion.calle && !direccion.calle.startsWith("PENDIENTE");

  /* El `<footer>` lo pone `MarcoPie`, que es lo único que necesita
     saber en qué página estamos: el tono del pie cambia según la ruta.
     Todo esto se arma en el servidor. */
  return (
    <MarcoPie>
      <div className="contenedor">
        <div className={estilos.grilla}>
          <div className={estilos.marca}>
            <Logo variante="letrasClaras" alto={50} fluido piso={32} vw={2.6} />
            <p className={estilos.bajada}>
              Un espacio dedicado a la enseñanza del maravilloso mundo de la
              fotografía. {aniosTrayectoria()} años enseñando a mirar.
            </p>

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

          {/*
            Los tres títulos del pie son `h2` y no `h4`.

            El pie cuelga del documento, no de la última sección de la
            página, así que su nivel es el de arriba de todo. Con `h4`
            cualquier página que no llegara a tener un `h3` —/contacto y
            /galeria terminan en el `h1`— saltaba dos niveles de golpe, y
            un lector de pantalla que navega por títulos se pierde en ese
            hueco. El tamaño no cambia: lo fija `.titulo`, no la etiqueta.
          */}
          <nav className={estilos.columna} aria-label="Navegación del pie">
            <h2 className={estilos.titulo}>Navegación</h2>
            <ul className={estilos.lista}>
              {[
                ...navegacion.filter(({ href }) => href !== "/"),
                ...secundarios,
              ].map(({ href, etiqueta }) => (
                <li key={href}>
                  <Link className={estilos.enlace} href={href}>
                    {etiqueta}
                  </Link>
                </li>
              ))}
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
              <li className={estilos.enlaceIcono}>
                <IconoUbicacion size={17} />
                <span>
                  {calleCargada
                    ? `${direccion.calle}, ${direccion.localidad}`
                    : `${direccion.localidad}, ${direccion.provincia}`}
                  {direccion.accesibilidad && (
                    <span className={estilos.acceso}>
                      {direccion.accesibilidad}
                    </span>
                  )}
                </span>
              </li>
            </ul>

            <div className={estilos.atencion}>
              <h2 className={estilos.titulo}>Atención</h2>
              <p className={estilos.horario}>
                {atencion.dias}{" "}
                <br />
                <strong>{atencion.horario}</strong>
              </p>
              <p className={estilos.nota}>{atencion.nota}</p>
            </div>
          </div>

          <div className={estilos.mapa}>
            <MapaUbicacion
              titulo={`Ubicación de ${site.nombre} en ${direccion.localidad}`}
              className={estilos.lienzoMapa}
            />
            {/* Debajo del mapa y no encima: el mapa se maneja solo, y un
                enlace por arriba le robaría el arrastre y el zoom. */}
            <a
              className={estilos.verMapa}
              href={comoLlegar()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir en Google Maps <span aria-hidden="true">→</span>
            </a>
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
    </MarcoPie>
  );
}
