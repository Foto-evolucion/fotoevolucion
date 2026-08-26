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
 */
export default function Beneficios({ items, columnas = 3 }) {
  return (
    <ul className={estilos.grilla} data-columnas={columnas}>
      {items.map((item, indice) => {
        const Icono = iconos[item.icono] ?? IconoCamara;

        return (
          <Reveal as="li" key={item.titulo} demora={indice * 60}>
            <div className={estilos.tarjeta}>
              <span className={estilos.icono}>
                <Icono width={26} height={26} />
              </span>
              <h3 className={estilos.titulo}>{item.titulo}</h3>
              <p className={estilos.texto}>{item.texto}</p>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
