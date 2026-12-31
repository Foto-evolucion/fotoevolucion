import Migas from "@/components/layout/Migas";
import Placeholder from "@/components/ui/Placeholder";
import Image from "next/image";
import { imagen } from "@/content/imagenes";
import { aniosTrayectoria } from "@/content/site";
import estilos from "./instituto.module.css";

export const metadata = {
  title: "El Instituto",
  /* Los años salen de `aniosTrayectoria()` y no escritos a mano: era el
     único lugar del sitio con la trayectoria fija, y en 2031 pasaba a ser
     mentira sin que nadie se enterara. */
  description: `Foto Evolución es una escuela de fotografía en Morón con ${aniosTrayectoria()} años de trayectoria. Clases prácticas, grupos reducidos y estudio equipado.`,
  alternates: { canonical: "/instituto" },
};

/**
 * Los cuatro beneficios, con el nombre que les da el diseño y la foto
 * que ya estaban cargados para cada uno. El diseño los muestra numerados y sin
 * texto: el título es todo lo que dicen.
 */
const BENEFICIOS = [
  /* La única con foto propia y real: una entrega de diplomas que pasó la
     escuela. Las otras tres son bocetos —comparten los fondos de la
     rueda de la portada, que son de archivo— y el cliente va a pasar las
     reales. Por eso esta es la única en color. */
  { titulo: "Certificación", imagen: "institutoCertificacion" },
  { titulo: "Estudio equipado", imagen: "beneficioEstudio" },
  { titulo: "Acompañamiento docente", imagen: "beneficioAcompanamiento" },
  { titulo: "Apuntes", imagen: "beneficioApuntes" },
];

/**
 * Un hueco de foto del diseño. Si la imagen ya está cargada se ve; si
 * todavía no llegó, queda el marcador con lo que tiene que ir, que es
 * para adentro y no para el visitante.
 */
function Hueco({ clave, className, prioritaria = false, sizes }) {
  const foto = imagen(clave);

  return (
    /* El contorno punteado solo mientras falte la foto: el hueco de
       adentro es del mismo negro que la página y sin esto no se ve dónde
       va. Con la foto cargada desaparece. */
    <div className={`${className} ${foto.pendiente ? estilos.pendiente : ""}`}>
      {foto.pendiente ? (
        <Placeholder
          descripcion={foto.alt}
          clave={foto.clave}
          ancho={foto.ancho}
          alto={foto.alto}
          nota={foto.nota}
        />
      ) : (
        <Image
          src={foto.src}
          alt={foto.alt}
          width={foto.ancho}
          height={foto.alto}
          sizes={sizes}
          priority={prioritaria}
        />
      )}
    </div>
  );
}

/**
 * El instituto.
 *
 * Sigue el diseño al pie de la letra: la escuela por dentro, cómo son
 * las clases y lo que viene incluido. Es más corta que la versión
 * anterior —se fueron la historia, el archivo, el equipamiento, el mapa
 * y la franja de cierre—, y así quedó aprobada.
 */
export default function PaginaInstituto() {
  return (
    <main className={estilos.pagina}>
      <Migas items={[{ href: "/instituto" }]} />

      <section className={estilos.hero}>
        <div className={estilos.ancho}>
          <p className={estilos.eyebrow}>Instituto</p>
          {/* El `{" "}` antes del salto no se ve —un espacio al final de
              un renglón no ocupa nada— pero sin él el título se lee
              «La escuelapor dentro» para cualquiera que extraiga el
              texto sin interpretar el `<br>`: un buscador, un lector de
              pantalla, el portapapeles. */}
          <h1>
            La escuela{" "}
            <br />
            por dentro
          </h1>
        </div>
      </section>

      <div className={estilos.ancho}>
        <Hueco
          clave="institutoEstudio"
          className={`${estilos.foto} ${estilos.apaisada}`}
          prioritaria
          sizes="(max-width: 60rem) 100vw, 67vw"
        />
      </div>

      <section className={estilos.seccion}>
        <div className={`${estilos.ancho} ${estilos.clases}`}>
          <div>
            <p className={estilos.rotulo}>Cómo son las clases</p>
            <p className={estilos.numero}>01</p>
            <h2>Aprender haciendo</h2>
            <p className={estilos.texto}>
              La teoría se explica mientras se practica. Cada concepto se
              aplica enseguida en ejercicios reales, dentro o fuera del
              estudio.
            </p>
          </div>

          <Hueco
            clave="institutoClase"
            className={estilos.foto}
            sizes="(max-width: 60rem) 100vw, 34vw"
          />
        </div>
      </section>

      <section className={`${estilos.seccion} ${estilos.cierre}`}>
        <div className={estilos.ancho}>
          <p className={estilos.rotulo}>Beneficios</p>
          <h2>Todo lo que necesitás, incluido</h2>

          <div className={estilos.grilla}>
            {BENEFICIOS.map((beneficio, i) => (
              <article key={beneficio.titulo} className={estilos.tarjeta}>
                <Hueco
                  clave={beneficio.imagen}
                  className={estilos.foto}
                  sizes="(max-width: 60rem) 100vw, 34vw"
                />
                <h3>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  {beneficio.titulo}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
