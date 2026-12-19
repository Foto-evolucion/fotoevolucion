import Image from "next/image";
import Link from "next/link";
import Contador from "@/components/ui/Contador";
import { imagen } from "@/content/imagenes";
import { site, aniosTrayectoria } from "@/content/site";
import estilos from "./HeroHome.module.css";

/**
 * Hero de la portada.
 *
 * Corre en el servidor: el titular, la bajada y los botones salen como
 * HTML estático, así que se pintan de inmediato y los buscadores los
 * leen sin ejecutar JavaScript. Lo único con JavaScript son las dos
 * cifras de abajo, que suben como un rodillo al aparecer.
 *
 * La foto es una sola y fija. Antes rotaba entre tres con un fundido;
 * el diseño de diciembre de 2026 usa este tríptico quieto, que es la
 * segunda de aquellas tres. Las otras dos siguen cargadas en el
 * registro de imágenes por si la escuela quiere cambiarla.
 */
export default function HeroHome() {
  const foto = imagen("heroHome2");
  const { promocion, alumnos } = site;

  return (
    <section className={estilos.hero}>
      {/* `fill` + `priority`: es la imagen más grande de la primera
          pantalla, o sea la que define el LCP. */}
      <Image
        className={estilos.foto}
        src={foto.src}
        alt=""
        fill
        sizes="100vw"
        priority
      />

      <div className={`contenedor ${estilos.contenido}`}>
        <h1 className={estilos.titulo}>
          Aprendé fotografía
          {/* El corte solo en pantallas anchas: en mobile el texto se
              acomoda solo y un salto fijo dejaría un renglón suelto. */}
          <br className={estilos.corte} /> de cero a profesional
        </h1>

        <p className={estilos.bajada}>
          La escuela de fotografía más completa, con estudio
          <br className={estilos.corte} /> totalmente equipado y amplio
          recorrido enseñando.
        </p>

        <div className={estilos.acciones}>
          {promocion.etiqueta && (
            <Link
              className={`${estilos.boton} ${estilos.promo}`}
              href={promocion.href}
            >
              {promocion.etiqueta}
            </Link>
          )}
          <Link className={`${estilos.boton} ${estilos.secundario}`} href="/cursos">
            Nuestros cursos
          </Link>
        </div>

        <ul className={estilos.cifras}>
          <li>
            <Contador hasta={aniosTrayectoria()} />
            <span>Años</span>
          </li>
          <li className={estilos.division} aria-hidden="true" />
          <li>
            <Contador hasta={alumnos} desde={1000} paso={1000} prefijo="+ " />
            <span>Alumnos</span>
          </li>
        </ul>
      </div>

      {/* El fundido sigue por debajo del hero, sobre la sección que
          viene, para que el empalme entre las dos no se note. */}
      <span className={estilos.desborde} aria-hidden="true" />
    </section>
  );
}
