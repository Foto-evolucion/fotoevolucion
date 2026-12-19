
import HeroHome from "@/components/sections/HeroHome";
import ObrasDelDirector from "./ObrasDelDirector";
import BloquePartido from "@/components/sections/BloquePartido";
import RuedaBeneficios from "@/components/sections/RuedaBeneficios";
import ElegiTuPlan from "@/components/sections/ElegiTuPlan";
import FranjaCTA from "@/components/sections/FranjaCTA";
import TituloSeccion from "@/components/ui/TituloSeccion";
import Boton from "@/components/ui/Boton";
import Figura from "@/components/ui/Figura";
import Reveal from "@/components/ui/Reveal";
import { cursoPorSlug, carrera, valorPublicable } from "@/content/courses";
import { galeria, rotacionFormaciones, imagen } from "@/content/imagenes";
import { beneficios } from "@/content/beneficios";
import { director, ctaDirector } from "@/content/personas";
import CarruselResenias from "@/components/people/CarruselResenias";
import { reseñasVisibles, hayReseñas } from "@/content/reviews";
import { aniosTrayectoria, site } from "@/content/site";
import estilos from "./page.module.css";
import { mensajes } from "@/lib/whatsapp";
import Galeria from "@/components/media/Galeria";

export const metadata = {
  title: "Escuela de Fotografía en Morón | Foto Evolución",
  description: site.descripcion,
  alternates: { canonical: "/" },
};

/*
  La galería de la portada va en tres columnas, así que la cantidad tiene
  que ser múltiplo de 3: con 5 quedaba un hueco en la última fila. Se
  redondea hacia abajo por las dudas, para que sumar o sacar fotos en
  content/imagenes.js nunca vuelva a dejar la grilla coja.
*/
const COLUMNAS_GALERIA = 3;
const FILAS_GALERIA = 2;

export default function Home() {
  const inicial = cursoPorSlug("inicial");
  const profesional = cursoPorSlug("profesional");

  /* Las fotos de fondo de la rueda se resuelven acá, en el servidor:
     así el componente no tiene que saber dónde viven los archivos ni
     cargar el registro entero en el navegador. */
  const fondosBeneficios = Object.fromEntries(
    beneficios
      .filter((beneficio) => beneficio.fondo)
      .map((beneficio) => [beneficio.fondo, imagen(beneficio.fondo)])
  );

  const galeriaPortada = galeria.slice(
    0,
    Math.min(
      COLUMNAS_GALERIA * FILAS_GALERIA,
      Math.floor(galeria.length / COLUMNAS_GALERIA) * COLUMNAS_GALERIA
    )
  );

  return (
    <>
      <HeroHome />

      {/*
        Beneficios y opiniones van juntos y no en dos secciones: en
        pantallas anchas comparten un mismo tramo de scroll, donde la
        rueda gira, se retira hacia arriba y le deja el lugar a las
        opiniones. En pantallas angostas son simplemente una debajo de
        la otra.
      */}
      <RuedaBeneficios items={beneficios} fondos={fondosBeneficios}>
        {/* El carrusel ya trae arriba la calificación de Google, así que
            acá no se agrega otra. */}
        {hayReseñas && (
          <div className="contenedor">
            <CarruselResenias reseñas={reseñasVisibles} />
          </div>
        )}
      </RuedaBeneficios>

      {/* ---------- Elegí tu plan ---------- */}
      <ElegiTuPlan />

      {/* ---------- Director ---------- */}
      <section className={`${estilos.franjaOscura}`} data-tono="oscuro">
        <div className="contenedor">
        <div className={estilos.director}>
          <Reveal className={estilos.directorTexto}>
            <TituloSeccion
              eyebrow={director.rol}
              titulo={director.nombre}
              tamano="grande"
            />
            {director.parrafosPortada.map((parrafo) => (
              <p key={parrafo} className={estilos.parrafo}>
                {parrafo}
              </p>
            ))}
            <Boton href="/director" variante="contorno">
              {ctaDirector}
            </Boton>
          </Reveal>

          <Reveal className={estilos.directorFoto} demora={80}>
            <Figura
              clave={director.imagen}
              sizes="(max-width: 64rem) 100vw, 45vw"
            />

            {/* Dos obras de Omar asomando en las esquinas del retrato.

                Estaban en el boceto original y se habían perdido al pasar
                el sitio a Next: la clase `directorFoto` seguía acá pero
                nunca llegó a tener regla en el CSS.

                Son las dos primeras de la selección que /director muestra
                entera, así que la portada adelanta un par y la página del
                director las tiene todas. */}
            <ObrasDelDirector claves={director.obras.slice(0, 2)} />
          </Reveal>
        </div>
        </div>
      </section>

      {/* ---------- Galería ---------- */}
      <section className={`contenedor ${estilos.seccion}`}>
        <div className={estilos.encabezado}>
          <TituloSeccion
            eyebrow="Galería"
            titulo="Una mirada que evoluciona"
            bajada="Trabajos de nuestros alumnos durante su formación."
          />
          <Boton
            href="/galeria"
            variante="contorno"
            className={estilos.encabezadoCta}
          >
            Ver galería completa
          </Boton>
        </div>
        {/* El mismo visor que usa /galeria: al hacer clic la foto se
            amplía, con flechas de teclado y cierre con Escape. La
            variante conserva el desfase alternado que tenía acá. */}
        <Galeria items={galeriaPortada} variante="portada" />
        
      </section>

      <FranjaCTA
        mensaje={mensajes.cierrePortada}
        tono="claro"
        bajada="Contanos qué te interesa y te ayudamos a elegir por dónde empezar."
      />
    </>
  );
}
