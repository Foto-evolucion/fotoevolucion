import Figura from "@/components/ui/Figura";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Reveal from "@/components/ui/Reveal";
import Beneficios from "@/components/sections/Beneficios";
import FranjaCTA from "@/components/sections/FranjaCTA";
import Ubicacion from "@/components/sections/Ubicacion";
import { beneficios, metodologia } from "@/content/beneficios";
import { aniosTrayectoria } from "@/content/site";
import estilos from "./instituto.module.css";
import { mensajes } from "@/lib/whatsapp";
import Migas from "@/components/layout/Migas";

export const metadata = {
  title: "El Instituto",
  description:
    "Foto Evolución es una escuela de fotografía en Castelar con tres décadas y media de trayectoria. Clases prácticas, grupos reducidos y estudio equipado.",
  alternates: { canonical: "/instituto" },
};

export default function PaginaInstituto() {
  const anios = aniosTrayectoria();

  return (
    <>
      <section className={`contenedor ${estilos.hero}`}>
        <Migas items={[{ nombre: "Instituto", href: "/instituto" }]} />

        <h1 className={estilos.titulo}>
          Una escuela con historia, experiencia y una mirada propia
        </h1>
        <Figura clave="institutoEstudio" prioritaria sizes="100vw" />
      </section>

      {/* ---------- Historia ---------- */}
      <section className={`contenedor ${estilos.seccion}`}>
        <div className={estilos.historia}>
          <div className={estilos.historiaTitulo}>
            <TituloSeccion
              eyebrow="Historia"
              titulo={`${anios} años formando la mirada`}
            />
          </div>

          <div className={estilos.historiaTexto}>
            <p className={estilos.destacado}>
              Foto Evolución nació hace {anios} años con el propósito de
              acercar la enseñanza de la fotografía profesional al oeste del
              Gran Buenos Aires.
            </p>

            <p className={estilos.parrafo}>
              Bajo la dirección de Omar Perera, la escuela se consolidó como un
              lugar de referencia para formarse en fotografía en la zona de
              Castelar y alrededores.
            </p>

            <p className={estilos.parrafo}>
              Nuestra trayectoria no se mide solo en {anios} años, sino en los
              alumnos que pasaron por estas aulas y encontraron acá no solo
              conocimiento técnico, sino una manera de mirar y una comunidad de
              colegas.
            </p>

            <div className={estilos.archivo}>
              <Reveal>
                <Figura
                  clave="institutoArchivo1"
                  zoom
                  sizes="(max-width: 48rem) 100vw, 30vw"
                />
              </Reveal>
              <Reveal demora={90} className={estilos.archivoDesfase}>
                <Figura
                  clave="institutoArchivo2"
                  zoom
                  sizes="(max-width: 48rem) 100vw, 30vw"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Metodología ---------- */}
      <section className={`${estilos.metodologia}`} data-tono="oscuro">
        <div className="contenedor">
          <div className={estilos.metodologiaEncabezado}>
            <TituloSeccion
              eyebrow="Metodología"
              titulo="Cómo son las clases"
              tamano="grande"
            />
            <p className={estilos.metodologiaBajada}>
              Un enfoque práctico y personalizado, con resultados visibles
              desde las primeras sesiones.
            </p>
          </div>

          {/* Numerada porque describe una secuencia real de cómo se
              estructura la cursada, no como adorno. */}
          <ol className={estilos.pasos}>
            {metodologia.map((paso, indice) => (
              <Reveal as="li" key={paso.titulo} demora={indice * 80}>
                <span className={estilos.numero}>
                  {String(indice + 1).padStart(2, "0")}
                </span>
                <h3 className={estilos.pasoTitulo}>{paso.titulo}</h3>
                <p className={estilos.pasoTexto}>{paso.texto}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Beneficios y equipamiento ---------- */}
      <section className={`contenedor ${estilos.seccion}`}>
        <div className={estilos.equipamiento}>
          <div className={estilos.equipamientoTexto}>
            <TituloSeccion
              eyebrow="Beneficios"
              titulo="Todo lo que necesitás, incluido"
              className={estilos.tituloEquipo}
            />
            <Beneficios items={beneficios.slice(0, 3)} columnas={1} />
          </div>

          <div className={estilos.collage}>
            <div className={estilos.collageColumna}>
              <Figura clave="equipo1" sizes="(max-width: 64rem) 50vw, 22vw" />
              <Figura clave="equipo2" sizes="(max-width: 64rem) 50vw, 22vw" />
            </div>
            <div
              className={`${estilos.collageColumna} ${estilos.collageDesfase}`}
            >
              <Figura clave="equipo3" sizes="(max-width: 64rem) 50vw, 22vw" />
              <Figura clave="equipo4" sizes="(max-width: 64rem) 50vw, 22vw" />
            </div>
          </div>
        </div>
      </section>

      <Ubicacion tono="oscuro" />

      <FranjaCTA
        mensaje={mensajes.cierreInstituto}
        tono="claro"
        bajada="Vení a conocer la escuela o escribinos y te contamos todo."
      />
    </>
  );
}
