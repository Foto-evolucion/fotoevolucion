import FormularioContacto from "@/components/forms/FormularioContacto";
import Migas from "@/components/layout/Migas";
import Mail from "@/components/ui/Mail";
import {
  IconoTelefono,
  IconoMail,
  IconoUbicacion,
} from "@/components/ui/Iconos";
import { site, emailPartes } from "@/content/site";
import {
  linkWhatsApp,
  mensajes,
  hayWhatsApp,
  whatsappLegible,
} from "@/lib/whatsapp";
import estilos from "./contacto.module.css";

export const metadata = {
  title: "Contacto",
  description:
    "Escuela de fotografía en Morón: República Oriental del Uruguay 27, a una cuadra y media de la estación. Lunes a jueves de 16:30 a 20:30.",
  alternates: { canonical: "/contacto" },
};

/**
 * Contacto.
 *
 * Dos columnas: el formulario a la izquierda y, al lado, las vías
 * directas —WhatsApp y mail—, el mapa y la dirección con los horarios.
 * El orden importa: quien quiere respuesta ya tiene arriba a la derecha
 * las dos formas de escribir sin esperar, y quien prefiere dejar la
 * consulta la escribe sin tener que bajar.
 */
export default function PaginaContacto() {
  const { direccion, atencion, email } = site;
  /* Mientras el mail no esté confirmado no se publica. */
  const hayMail = email && !email.startsWith("PENDIENTE");

  /* El mapa apunta a la puerta y no al centro del barrio: las
     coordenadas salen del pin de la dirección. */
  const punto = `${direccion.lat},${direccion.lng}`;
  const mapaIncrustado = `https://www.google.com/maps?q=${encodeURIComponent(
    punto
  )}&z=17&output=embed`;

  return (
    <main className={estilos.pagina}>
      <Migas items={[{ href: "/contacto" }]} />

      <div className={estilos.encabezado}>
        <h1>Contacto</h1>
        <p>
          Estamos para responder todas tus dudas.
          <br />
          Escribinos o vení a conocer la escuela.
        </p>
      </div>

      <div className={estilos.grilla}>
        <FormularioContacto />

        <aside className={estilos.info} aria-label="Otras formas de contacto">
          {hayWhatsApp && (
            <div className={estilos.fila}>
              <span className={estilos.clave}>WhatsApp</span>
              <a
                className={estilos.enlaceFila}
                href={linkWhatsApp(mensajes.general)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconoTelefono width={18} height={18} />
                <span>{whatsappLegible()}</span>
              </a>
            </div>
          )}

          {hayMail && (
            <div className={estilos.fila}>
              <span className={estilos.clave}>Mail</span>
              <span className={estilos.enlaceFila}>
                <IconoMail width={18} height={18} />
                <Mail {...emailPartes} />
              </span>
            </div>
          )}

          <div className={estilos.mapa}>
            <iframe
              src={mapaIncrustado}
              title={`Mapa: ${site.nombre} en ${direccion.localidad}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <p className={estilos.direccion}>
            <IconoUbicacion width={18} height={18} />
            <span>
              {direccion.calle}, {direccion.localidad}
              {direccion.accesibilidad && (
                <span className={estilos.acceso}>
                  {direccion.accesibilidad}
                </span>
              )}
              <strong>Atención al público</strong>
              {atencion.dias} de {atencion.horario}
              <br />
              {atencion.nota}
            </span>
          </p>
        </aside>
      </div>
    </main>
  );
}
