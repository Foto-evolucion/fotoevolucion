import Link from "next/link";
import Figura from "@/components/ui/Figura";
import Reveal from "@/components/ui/Reveal";
import TituloSeccion from "@/components/ui/TituloSeccion";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { staff, hayStaff, director } from "@/content/personas";
import estilos from "./staff.module.css";

export const metadata = {
  title: "Equipo docente",
  description:
    "Conocé al equipo de Foto Evolución: fotógrafos en actividad que acompañan a los alumnos durante toda la cursada.",
  alternates: { canonical: "/staff" },
};

export default function PaginaStaff() {
  return (
    <>
      <section className={`contenedor ${estilos.hero}`}>
        <TituloSeccion
          eyebrow="Equipo"
          titulo="Las personas detrás de cada clase"
          bajada="Fotógrafos en actividad, que enseñan lo que practican y acompañan a cada alumno de cerca."
          nivel="h1"
          tamano="grande"
        />
      </section>

      <section className={`contenedor ${estilos.seccion}`}>
        {hayStaff ? (
          <ul className={estilos.grilla}>
            {staff.map((persona, indice) => (
              <Reveal
                as="li"
                key={persona.nombre}
                demora={indice * 80}
                className={estilos.persona}
              >
                <Figura
                  clave={persona.imagen}
                  gris
                  sizes="(max-width: 48rem) 100vw, 33vw"
                />
                <h2 className={estilos.nombre}>{persona.nombre}</h2>
                <p className={estilos.especialidad}>{persona.especialidad}</p>
                {persona.bio && <p className={estilos.bio}>{persona.bio}</p>}
              </Reveal>
            ))}
          </ul>
        ) : (
          /* Los tres docentes del boceto eran inventados y no se migraron.
             Hasta que lleguen los reales, la página presenta al director,
             que es el único dato confirmado. */
          <div className={estilos.soloDirector}>
            <div className={estilos.soloDirectorFoto}>
              <Figura
                clave={director.imagen}
                gris
                sizes="(max-width: 64rem) 100vw, 40vw"
              />
            </div>
            <div className={estilos.soloDirectorTexto}>
              <p className={estilos.rol}>{director.rol}</p>
              <h2 className={estilos.nombreGrande}>{director.nombre}</h2>
              <p className={estilos.bio}>{director.parrafos[1]}</p>
              <Link className={estilos.enlace} href="/director">
                Conocé su trayectoria →
              </Link>
            </div>
          </div>
        )}
      </section>

      <FranjaCTA />
    </>
  );
}
