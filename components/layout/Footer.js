"use client";

import { usePathname } from "next/navigation";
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
import Logo from "./Logo";
import estilos from "./Footer.module.css";
import EnlaceWhatsAppPie from "./EnlaceWhatsAppPie";
import { tienePieClaro } from "@/lib/tono";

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
  const ruta = usePathname();
  const anio = new Date().getFullYear();
  const { direccion, atencion, redes, email } = site;

  const redesActivas = Object.entries(redes).filter(([, url]) => url);
  const emailCargado = email && !email.startsWith("PENDIENTE");
  const calleCargada =
    direccion.calle && !direccion.calle.startsWith("PENDIENTE");

  /* El mapa se centra en las coordenadas que tenemos, no en el enlace de
     la ficha: la ficha todavía apunta al domicilio anterior y el pin
     quedaría en otra cuadra. Ver la nota en content/site.js. */
  const punto =
    direccion.lat && direccion.lng
      ? `${direccion.lat},${direccion.lng}`
      : `${direccion.calle}, ${direccion.localidad}, ${direccion.provincia}`;
  const mapa = `https://www.google.com/maps?q=${encodeURIComponent(
    punto
  )}&z=17&output=embed`;

  /* El pie va claro en seis de las once páginas del diseño. Ver
     `tienePieClaro` en lib/tono.js, que explica por qué en esas. */
  const claro = tienePieClaro(ruta);

  return (
    <footer className={`${estilos.footer} ${claro ? estilos.claro : ""}`}>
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

          <nav className={estilos.columna} aria-label="Navegación del pie">
            <h4 className={estilos.titulo}>Navegación</h4>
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
            <h4 className={estilos.titulo}>Contacto</h4>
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
              <h4 className={estilos.titulo}>Atención</h4>
              <p className={estilos.horario}>
                {atencion.dias}
                <br />
                <strong>{atencion.horario}</strong>
              </p>
              <p className={estilos.nota}>{atencion.nota}</p>
            </div>
          </div>

          <div className={estilos.mapa}>
            <iframe
              src={mapa}
              title={`Ubicación de ${site.nombre} en ${direccion.localidad}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            {/* Debajo del mapa y no encima: el iframe se maneja solo, y un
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
    </footer>
  );
}
