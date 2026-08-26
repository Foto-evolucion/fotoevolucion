import Boton from "@/components/ui/Boton";
import { linkWhatsApp, mensajes } from "@/lib/whatsapp";
import { IconoFlecha } from "@/components/ui/Iconos";
import estilos from "./FranjaCTA.module.css";

/**
 * Cierre de página: franja a todo el ancho con titular grande y CTA.
 *
 * En el boceto esta franja era de color de acento con el titular encima.
 * El celeste de la identidad nueva no da contraste suficiente como fondo
 * de un bloque completo —y el brief pide que no sea dominante—, así que
 * la franja va en negro y el celeste queda en el botón, que es donde
 * tiene que guiar la vista.
 */
export default function FranjaCTA({
  titulo = "Tu próxima fotografía empieza acá.",
  mensaje = mensajes.general,
  etiqueta = "Consultar por WhatsApp",
}) {
  return (
    <section className={`${estilos.franja} ancho-total`} data-tono="oscuro">
      <div className="contenedor">
        <div className={estilos.contenido}>
          <h2 className={estilos.titulo}>{titulo}</h2>
          <Boton href={linkWhatsApp(mensaje)} tamano="grande">
            {etiqueta}
            <IconoFlecha width={18} height={18} />
          </Boton>
        </div>
      </div>
    </section>
  );
}
