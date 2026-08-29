import Link from "next/link";
import Persona from "@/components/people/Persona";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Reveal from "@/components/ui/Reveal";
import FranjaCTA from "@/components/sections/FranjaCTA";
import { grupos, staffPorGrupo } from "@/content/personas";
import estilos from "./staff.module.css";
import { mensajes } from "@/lib/whatsapp";
import DatosEstructurados from "@/components/DatosEstructurados";
import { equipoDocente } from "@/lib/structured-data";
import Migas from "@/components/layout/Migas";

export const metadata = {
  title: "Equipo docente",
  description:
    "El equipo docente de Foto Evolución: fotógrafos profesionales en actividad que acompañan a cada alumno durante toda la cursada, en la escuela de Castelar.",
  alternates: { canonical: "/staff" },
};

export default function PaginaStaff() {
  return (
    <>
      <DatosEstructurados datos={equipoDocente()} />

      <section className={`contenedor ${estilos.hero}`}>
        <Migas items={[{ nombre: "Equipo", href: "/staff" }]} />

        <TituloSeccion
          eyebrow="Equipo"
          titulo="Las personas detrás de cada clase"
          bajada="Fotógrafos en actividad, que enseñan lo que practican y acompañan a cada alumno de cerca."
          nivel="h1"
          tamano="grande"
        />
      </section>

      {grupos.map((grupo) => {
        const personas = staffPorGrupo(grupo.clave);
        if (!personas.length) return null;

        return (
          <section key={grupo.clave} className={`contenedor ${estilos.seccion}`}>
            <h2 className={estilos.grupoTitulo}>{grupo.titulo}</h2>

            <div className={estilos.grilla}>
              {personas.map((persona, indice) => (
                <Reveal
                  key={persona.nombre}
                  demora={indice * 70}
                  /* La clase va acá y no en Persona: el elemento de la
                     grilla es este Reveal, así que grid-column tiene que
                     aplicarse sobre él para que ocupe dos columnas. */
                  className={
                    grupo.clave === "direccion" ? estilos.destacado : ""
                  }
                >
                  <Persona
                    persona={persona}
                    destacada={grupo.clave === "direccion"}
                  />
                </Reveal>
              ))}
            </div>
          </section>
        );
      })}

      <section className={estilos.franjaOscura} data-tono="oscuro">
        <div className={`contenedor ${estilos.contexto}`}>
        <h2 className={estilos.contextoTitulo}>Cómo trabaja el equipo</h2>
        <p>
          Las clases las dictan fotógrafos que siguen trabajando de esto, no
          docentes que enseñan una teoría que no practican. Eso cambia la
          manera de explicar: los ejemplos salen de encargos reales y las
          correcciones apuntan a lo que efectivamente se le pide a un fotógrafo
          cuando trabaja.
        </p>
        <p>
          Los grupos son reducidos justamente para que esto sea posible. Cada
          alumno recibe devoluciones sobre sus propios trabajos, clase a clase,
          y no una corrección general para todos. El resultado se puede ver en{" "}
          <Link className={estilos.enlace} href="/galeria">
            la galería de trabajos de alumnos
          </Link>
          , y el detalle de cada nivel en{" "}
          <Link className={estilos.enlace} href="/cursos">
            nuestros cursos
          </Link>
          .
        </p>
        </div>
      </section>

      <FranjaCTA
        mensaje={mensajes.cierreStaff}
        tono="claro"
        bajada="Vení a conocerlos: escribinos y coordinamos una visita a la escuela."
      />
    </>
  );
}
