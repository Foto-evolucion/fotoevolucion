import HeroHome from "@/components/sections/HeroHome";
import RuedaBeneficios from "@/components/sections/RuedaBeneficios";
import ElegiTuPlan from "@/components/sections/ElegiTuPlan";
import DirectorPortada from "@/components/sections/DirectorPortada";
import HechoEnClase from "@/components/sections/HechoEnClase";
import FranjaCTA from "@/components/sections/FranjaCTA";
import CarruselResenias from "@/components/people/CarruselResenias";
import { imagen } from "@/content/imagenes";
import { beneficios } from "@/content/beneficios";
import { reseñasVisibles, hayReseñas } from "@/content/reviews";
import { site } from "@/content/site";
import { mensajes } from "@/lib/whatsapp";

export const metadata = {
  title: "Escuela de Fotografía en Morón | Foto Evolución",
  description: site.descripcion,
  alternates: { canonical: "/" },
};

export default function Home() {
  /* Las fotos de fondo de la rueda se resuelven acá, en el servidor:
     así el componente no tiene que saber dónde viven los archivos ni
     cargar el registro entero en el navegador. */
  const fondosBeneficios = Object.fromEntries(
    beneficios
      .filter((beneficio) => beneficio.fondo)
      .map((beneficio) => [beneficio.fondo, imagen(beneficio.fondo)])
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

      <ElegiTuPlan />

      <DirectorPortada />

      <HechoEnClase />

      {/*
        El cierre. En el diseño acá hay además un personaje que asoma en
        la esquina y saluda; va en el próximo paso.

        Entre "Hecho en clase" y este cierre, el diseño deja un hueco
        rotulado "espacio para las nuevas secciones: workshops, galería,
        staff, preguntas frecuentes". Está vacío en la maqueta y sigue
        vacío acá hasta que la escuela decida qué va.
      */}
      <FranjaCTA
        mensaje={mensajes.cierrePortada}
        tono="claro"
        bajada="Contanos qué te interesa y te ayudamos a elegir por dónde empezar."
      />
    </>
  );
}
