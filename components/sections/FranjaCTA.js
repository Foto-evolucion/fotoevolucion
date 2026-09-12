import Boton from "@/components/ui/Boton";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import { IconoFlecha } from "@/components/ui/Iconos";
import estilos from "./FranjaCTA.module.css";

/**
 * Cierre de página: franja a todo el ancho con titular grande y CTA.
 *
 * El titular es el mismo en todo el sitio y por eso vive acá, como valor
 * por defecto. Hubo un tiempo en que cuatro páginas —carrera, curso,
 * preguntas y workshops— pasaban el suyo; se sacaron a propósito, para que
 * el cierre diga siempre lo mismo. Si alguna vez hace falta uno distinto,
 * la prop `titulo` sigue estando.
 *
 * En el boceto esta franja era de color de acento con el titular encima.
 * El celeste de la identidad nueva no da contraste suficiente como fondo
 * de un bloque completo —y el brief pide que no sea dominante—, así que
 * la franja va en negro y el celeste queda en el botón, que es donde
 * tiene que guiar la vista.
 */
export default function FranjaCTA({
  titulo = "Tu próxima fotografía empieza acá.",
  bajada,
  mensaje = mensajes.general,
  etiqueta = "Consultar por WhatsApp",
  /* En la portada el cierre va claro, porque justo debajo arranca el pie,
     que es oscuro: dos bloques oscuros seguidos se leen como uno solo y el
     cierre pierde presencia. */
  tono = "oscuro",
}) {
  const oscuro = tono === "oscuro";

  return (
    <section
      className={`${estilos.franja} ${oscuro ? "" : estilos.clara}`}
      data-tono={oscuro ? "oscuro" : undefined}
    >
      <div className="contenedor">
        <div className={estilos.contenido}>
          <h2 className={estilos.titulo}>{titulo}</h2>
          {bajada && <p className={estilos.bajada}>{bajada}</p>}
          <Boton href={linkWhatsApp(mensaje)} tamano="grande">
            {etiqueta}
            <IconoFlecha width={18} height={18} />
          </Boton>
        </div>
      </div>
    </section>
  );
}
