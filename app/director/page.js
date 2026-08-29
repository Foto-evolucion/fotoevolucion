import Figura from "@/components/ui/Figura";
import Reveal from "@/components/ui/Reveal";
import TituloSeccion from "@/components/ui/TituloSeccion";
import { IconoInstagram } from "@/components/ui/Iconos";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { director } from "@/content/personas";
import { aniosTrayectoria } from "@/content/site";
import estilos from "./director.module.css";
import { mensajes } from "@/lib/whatsapp";
import Migas from "@/components/layout/Migas";
import DatosEstructurados from "@/components/DatosEstructurados";
import { fichaDirector } from "@/lib/structured-data";

export const metadata = {
  title: `${director.nombre}, director`,
  description: `${director.nombre} enseña fotografía desde hace ${aniosTrayectoria()} años y dirige Foto Evolución, la escuela de fotografía de Castelar, en la zona oeste del Gran Buenos Aires.`,
  alternates: { canonical: "/director" },
};

export default function PaginaDirector() {
  const tieneTrayectoria = director.trayectoria.length > 0;

  return (
    <>
      <DatosEstructurados datos={fichaDirector()} />

      <section className={`contenedor ${estilos.hero}`}>
        <Migas items={[{ href: "/staff" }, { href: "/director" }]} />

        <div className={estilos.heroTexto}>
          <p className={estilos.rol}>{director.rol}</p>
          <h1 className={estilos.titulo}>{director.nombre}</h1>
          <p className={estilos.resumen}>
            Dirige Foto Evolución desde su fundación, hace {aniosTrayectoria()}{" "}
            años, en Castelar.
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

        <div className={estilos.heroFoto}>
          <Figura
            clave={director.imagen}
            prioritaria
            sizes="(max-width: 64rem) 100vw, 45vw"
          />
        </div>
      </section>

      {/* ---------- Presentación ---------- */}
      <section className={`contenedor ${estilos.seccion}`}>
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
      </section>

      {/* Solo se renderiza cuando el cliente confirme las credenciales.
          Ver content/personas.js */}
      {tieneTrayectoria && (
        <section className={`contenedor ${estilos.seccion}`}>
          <TituloSeccion
            eyebrow="Trayectoria"
            titulo="Formación y experiencia"
            className={estilos.tituloSuelto}
          />
          <ul className={estilos.trayectoria}>
            {director.trayectoria.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- Obra ---------- */}
      <section className={estilos.franjaOscura} data-tono="oscuro">
        <div className="contenedor">
        <TituloSeccion
          eyebrow="Su mirada"
          titulo="Obra propia"
          bajada="Una selección de trabajos de autoría de Omar Perera."
          className={estilos.tituloSuelto}
        />
        <ul className={estilos.obras}>
          {director.obras.map((clave, indice) => (
            <Reveal as="li" key={clave} demora={indice * 80}>
              <Figura
                clave={clave}
                zoom
                sizes="(max-width: 48rem) 100vw, 45vw"
              />
            </Reveal>
          ))}
        </ul>
        </div>
      </section>

      <FranjaCTA
        mensaje={mensajes.cierreDirector}
        tono="claro"
        bajada="Escribinos y te contamos cómo son las clases y por dónde conviene empezar."
      />
    </>
  );
}
