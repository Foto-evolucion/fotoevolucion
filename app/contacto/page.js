import TituloSeccion from "@/components/ui/TituloSeccion";
import Mail from "@/components/ui/Mail";
import FormularioContacto from "@/components/forms/FormularioContacto";
import Ubicacion from "@/components/sections/Ubicacion";
import { IconoWhatsApp, IconoMail, IconoUbicacion } from "@/components/ui/Iconos";
import { site, emailPartes } from "@/content/site";
import { linkWhatsApp, mensajes, hayWhatsApp } from "@/lib/whatsapp";
import estilos from "./contacto.module.css";
import Migas from "@/components/layout/Migas";

export const metadata = {
  title: "Contacto",
  description:
    "Escuela de fotografía en Morón: República Oriental del Uruguay 27, a una cuadra y media de la estación. Lunes a jueves de 16:30 a 20:30.",
  alternates: { canonical: "/contacto" },
};

export default function PaginaContacto() {
  const { direccion, email } = site;
  const emailCargado = email && !email.startsWith("PENDIENTE");

  return (
    <>
      <section className={`contenedor ${estilos.seccion}`}>
        <Migas items={[{ href: "/contacto" }]} />

        <div className={estilos.grilla}>
          <div className={estilos.info}>
            <TituloSeccion
              eyebrow="Contacto"
              titulo="Hablemos de fotografía"
              bajada="Estamos para responder todas tus dudas. Escribinos o vení a conocer la escuela."
              nivel="h1"
              tamano="grande"
            />

            <ul className={estilos.canales}>
              {hayWhatsApp && (
                <li className={estilos.canal}>
                  <span className={estilos.canalIcono}>
                    <IconoWhatsApp size={20} />
                  </span>
                  <div>
                    <h2 className={estilos.canalTitulo}>WhatsApp</h2>
                    <a
                      className={estilos.canalEnlace}
                      href={linkWhatsApp(mensajes.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Consultar ahora
                    </a>
                    <p className={estilos.canalNota}>
                      Es la vía más rápida para tener respuesta.
                    </p>
                  </div>
                </li>
              )}

              {emailCargado && (
                <li className={estilos.canal}>
                  <span className={estilos.canalIcono}>
                    <IconoMail width={20} height={20} />
                  </span>
                  <div>
                    <h2 className={estilos.canalTitulo}>Email</h2>
                    <Mail {...emailPartes} className={estilos.canalEnlace} />
                  </div>
                </li>
              )}

              <li className={estilos.canal}>
                <span className={estilos.canalIcono}>
                  <IconoUbicacion width={20} height={20} />
                </span>
                <div>
                  <h2 className={estilos.canalTitulo}>Dónde estamos</h2>
                  <p className={estilos.canalTexto}>
                    {direccion.localidad}, {direccion.provincia}
                  </p>
                  {direccion.accesibilidad && (
                    <p className={estilos.canalNota}>
                      {direccion.accesibilidad}
                    </p>
                  )}
                </div>
              </li>
            </ul>
          </div>

          <div className={estilos.formulario}>
            <h2 className={estilos.formularioTitulo}>Escribinos</h2>
            <FormularioContacto />
          </div>
        </div>
      </section>

      <Ubicacion compacto />
    </>
  );
}
