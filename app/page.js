
import HeroHome from "@/components/sections/HeroHome";
import ObrasDelDirector from "./ObrasDelDirector";
import BloquePartido from "@/components/sections/BloquePartido";
import RuedaBeneficios from "@/components/sections/RuedaBeneficios";
import ElegiTuPlan from "@/components/sections/ElegiTuPlan";
import DirectorPortada from "@/components/sections/DirectorPortada";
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

      {/* ---------- El director ---------- */}
      <DirectorPortada />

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
