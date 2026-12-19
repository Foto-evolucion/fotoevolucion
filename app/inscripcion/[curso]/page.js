import { notFound } from "next/navigation";
import FlujoInscripcion from "@/components/forms/FlujoInscripcion";
import Logo from "@/components/layout/Logo";
import { variantes, variantePorSlug, opcionesDeCursada } from "@/content/inscripcion";
import { leerTerminos } from "@/lib/terminos";
import estilos from "./inscripcion.module.css";

/**
 * Inscripción a un curso.
 *
 * Página privada: se llega solo por el enlace que la escuela envía por
 * WhatsApp una vez confirmado el interés. Cada curso tiene el suyo, así
 * que el alumno ya llega con los Términos que le corresponden y sin tener
 * que elegir nada.
 *
 *   /inscripcion/inicial
 *   /inscripcion/inicial-avanzado
 *   /inscripcion/profesional
 */

export function generateStaticParams() {
  return variantes.map((variante) => ({ curso: variante.slug }));
}

export async function generateMetadata({ params }) {
  const { curso } = await params;
  const variante = variantePorSlug(curso);
  if (!variante) return {};

  return {
    title: `Inscripción — ${variante.nombre}`,
    /* No se indexa: no es una página pública. */
    robots: { index: false, follow: false },
  };
}

export default async function PaginaInscripcion({ params }) {
  const { curso } = await params;
  const variante = variantePorSlug(curso);
  if (!variante) notFound();

  const terminos = leerTerminos(variante.terminos);
  if (!terminos) notFound();

  return (
    <main className={`contenedor ${estilos.pagina}`}>
      <header className={estilos.encabezado}>
        <Logo variante="letras" alto={34} />
        <p className={estilos.eyebrow}>Inscripción</p>
        <h1 className={estilos.titulo}>{variante.nombre}</h1>
        {variante.nota && <p className={estilos.nota}>{variante.nota}</p>}
        <p className={estilos.bajada}>
          Dos pasos: leés y aceptás las condiciones de cursada, y después
          completás tus datos.
        </p>
      </header>

      <FlujoInscripcion
        variante={variante}
        terminos={terminos}
        opcionesCursada={opcionesDeCursada(variante)}
      />
    </main>
  );
}
