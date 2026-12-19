import Figura from "@/components/ui/Figura";
import Galeria from "@/components/media/Galeria";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Reveal from "@/components/ui/Reveal";
import {
  IconoInstagram,
  IconoApuntes,
  IconoCertificado,
  IconoIdea,
  IconoCamara,
  IconoSeguimiento,
  IconoEstrella,
} from "@/components/ui/Iconos";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { director } from "@/content/personas";
import { aniosTrayectoria } from "@/content/site";
import estilos from "./director.module.css";
import { mensajes } from "@/lib/whatsapp";
import Migas from "@/components/layout/Migas";
import DatosEstructurados from "@/components/DatosEstructurados";
import { fichaDirector } from "@/lib/structured-data";

/**
 * Un ícono por credencial, en el mismo orden que `director.trayectoria`
 * en content/personas.js: formación, fundación, mentores, trabajo
 * publicitario, jurado, reconocimientos. Es posicional a propósito —si
 * el cliente reordena o suma una línea ahí, hay que revisar esta lista
 * también.
 */
const iconosTrayectoria = [
  IconoApuntes,
  IconoCertificado,
  IconoIdea,
  IconoCamara,
  IconoSeguimiento,
  IconoEstrella,
];

export const metadata = {
  title: `${director.nombre}, director`,
  description: `${director.nombre} enseña fotografía desde hace ${aniosTrayectoria()} años y dirige Foto Evolución, la escuela de fotografía de Morón, en la zona oeste del Gran Buenos Aires.`,
  alternates: { canonical: "/director" },
};

export default function PaginaDirector() {
  const tieneTrayectoria = director.trayectoria.length > 0;

  return (
    <main>
      <DatosEstructurados datos={fichaDirector()} />

      <section className={`contenedor ${estilos.hero}`}>
        <Migas items={[{ href: "/staff" }, { href: "/director" }]} />

        <div className={estilos.heroTexto}>
          <p className={estilos.rol}>{director.rol}</p>
          <h1 className={estilos.titulo}>{director.nombre}</h1>
          <p className={estilos.resumen}>
            Dirige Foto Evolución desde su fundación, hace {aniosTrayectoria()}{" "}
            años, en Morón.
          </p>

          {director.instagram && (
            <a
              className={estilos.instagram}
              href={director.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconoInstagram size={18} />
              Ver su trabajo en Instagram
            </a>
          )}
        </div>

        {/* Sin clase: la columna la da el grid de `.hero` por posición, y
            el aspecto de la foto lo trae `Figura`. Mismo envoltorio que el
            hero de /carrera. */}
        <div>
          <Figura
            clave={director.imagen}
            prioritaria
            sizes="(max-width: 64rem) 100vw, 45vw"
          />
        </div>
      </section>

      {/* ---------- Presentación + trayectoria ----------
          Una sola sección con las dos cosas lado a lado en desktop, en
          vez de dos apiladas: mismo reparto 6/6 que el hero. La segunda
          columna solo se arma cuando el cliente confirme las credenciales
          (ver content/personas.js). */}
      <section className={`contenedor ${estilos.seccion}`}>
        <div className={tieneTrayectoria ? estilos.presentacion : undefined}>
          <div className={estilos.texto}>
            {director.parrafos.map((parrafo, indice) => (
              <p
                key={parrafo}
                className={indice === 0 ? estilos.destacado : estilos.parrafo}
              >
                {parrafo}
              </p>
            ))}
          </div>

          {tieneTrayectoria && (
            <div>
              <TituloSeccion
                eyebrow="Trayectoria"
                titulo="Formación y experiencia"
                className={estilos.tituloSuelto}
              />
              <ul className={estilos.trayectoria}>
                {director.trayectoria.map((item, indice) => {
                  const Icono = iconosTrayectoria[indice] ?? IconoCertificado;

                  return (
                    <Reveal
                      as="li"
                      key={item}
                      demora={indice * 60}
                      /* Las dos primeras son la única frase corta que
                         combina bien de a par; de la tercera en adelante
                         son un párrafo entero y ocupan el ancho completo
                         (ver la nota en director.module.css). */
                      className={indice < 2 ? estilos.item : `${estilos.item} ${estilos.itemAncho}`}
                    >
                      <span className={estilos.icono}>
                        <Icono width={18} height={18} />
                      </span>
                      <p className={estilos.itemTexto}>{item}</p>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ---------- Obra ---------- */}
      <section className={estilos.franjaOscura} data-tono="oscuro">
        <div className="contenedor">
        <TituloSeccion
          eyebrow="Su mirada"
          titulo="Obra propia"
          bajada="Una selección de trabajos de autoría de Omar Perera."
          className={estilos.tituloSuelto}
        />
        {/* La misma galería que /galeria, con su visor: la obra de un
            fotógrafo tiene que poder verse en grande, y con figuras
            sueltas no se ampliaba. La variante la deja en tres columnas
            fijas, que con seis fotos son dos filas parejas. */}
        <Galeria
          items={director.obras.map((clave) => ({ clave }))}
          variante="obra"
        />
        </div>
      </section>

      <FranjaCTA
        mensaje={mensajes.cierreDirector}
        tono="claro"
        bajada="Escribinos y te contamos cómo son las clases y por dónde conviene empezar."
      />
    </main>
  );
}
