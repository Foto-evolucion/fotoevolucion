import Boton from "@/components/ui/Boton";
import FondoHero from "./FondoHero";
import { heroHome, SEGUNDOS_HERO, imagen } from "@/content/imagenes";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import { aniosTrayectoria } from "@/content/site";
import Calificacion from "@/components/people/Calificacion";
import estilos from "./HeroHome.module.css";

/**
 * Hero de la Home.
 *
 * Este componente corre en el servidor: el titular, la bajada y los
 * botones salen como HTML estático, así que se pintan de inmediato y los
 * buscadores los leen sin ejecutar JavaScript.
 *
 * Lo único interactivo es el fondo, aislado en FondoHero.
 */
export default function HeroHome() {
  /* Se resuelven acá, en el servidor, para que FondoHero no tenga que
     saber dónde viven los archivos ni cargar el registro completo. */
  const fotos = heroHome.map((item) => imagen(item.clave));

  return (
    <section className={`${estilos.hero} ancho-total`}>
      <FondoHero fotos={fotos} segundos={SEGUNDOS_HERO} />

      <div className={`contenedor ${estilos.contenido}`}>
        <p className={estilos.eyebrow}>
          Escuela de Fotografía · Castelar, Buenos Aires
        </p>

        <h1 className={estilos.titulo}>
          Aprendé a ver.
          <br />
          Aprendé a fotografiar.
        </h1>

        <p className={estilos.bajada}>
          Formación profesional en fotografía en Castelar, con clases
          prácticas desde el primer día y grupos reducidos.
        </p>

        <div className={estilos.acciones}>
          <Boton href="/cursos" tamano="grande">
            Conocé nuestros cursos
          </Boton>
          <Boton
            href={linkWhatsApp(mensajes.general)}
            variante="inverso"
            tamano="grande"
          >
            Consultar por WhatsApp
          </Boton>
        </div>

        <div className={estilos.pie}>
          <span className={estilos.trayectoria}>
            {aniosTrayectoria()} años formando fotógrafos en la zona oeste
          </span>
          <Calificacion compacto />
        </div>
      </div>
    </section>
  );
}
