import Reveal from "@/components/ui/Reveal";
import {
  IconoCamara,
  IconoApuntes,
  IconoSeguimiento,
  IconoIdea,
  IconoCertificado,
} from "@/components/ui/Iconos";
import estilos from "./Beneficios.module.css";

const iconos = {
  camara: IconoCamara,
  apuntes: IconoApuntes,
  seguimiento: IconoSeguimiento,
  idea: IconoIdea,
  certificado: IconoCertificado,
};

/**
 * Grilla de beneficios con ícono.
 * Se usa en Home, Instituto y en cada página de curso.
 *
 * Un beneficio marcado como `destacado` ocupa el doble de ancho y acomoda
 * el ícono al costado del texto. Es el recurso que usaba el boceto para
 * que cinco tarjetas no dejen coja la última fila de una grilla de tres,
 * y de paso le da más peso al beneficio que la escuela más quiere
 * mostrar.
 */
export default function Beneficios({ items, columnas = 3 }) {
  return (
    <ul className={estilos.grilla} data-columnas={columnas}>
      {items.map((item, indice) => {
        const Icono = iconos[item.icono] ?? IconoCamara;

        return (
          <Reveal
            as="li"
            key={item.titulo}
            demora={indice * 60}
            className={item.destacado ? estilos.doble : undefined}
          >
            <div
              className={`${estilos.tarjeta} ${item.destacado ? estilos.tarjetaDoble : ""}`}
            >
              <span className={estilos.icono}>
                <Icono width={26} height={26} />
              </span>
              <div className={estilos.cuerpo}>
                <h3 className={estilos.titulo}>{item.titulo}</h3>
                <p className={estilos.texto}>{item.texto}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
