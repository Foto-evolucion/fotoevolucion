import Reveal from "@/components/ui/Reveal";
import {
  IconoCamara,
  IconoEstudio,
  IconoApuntes,
  IconoSeguimiento,
  IconoIdea,
  IconoCertificado,
} from "@/components/ui/Iconos";
import estilos from "./Beneficios.module.css";

const iconos = {
  camara: IconoCamara,
  estudio: IconoEstudio,
  apuntes: IconoApuntes,
  seguimiento: IconoSeguimiento,
  idea: IconoIdea,
  certificado: IconoCertificado,
};

/**
 * Grilla de beneficios con ícono.
 * Se usa en Home, Instituto y en cada página de curso.
 *
 * Hay dos formas de destacar un beneficio:
 *
 *   `destacado`  ocupa el doble de ancho y acuesta el ícono al costado.
 *                Es el recurso que usaba el boceto para que cinco
 *                tarjetas no dejen coja la última fila de una grilla de
 *                tres. Solo puede haber uno: con dos, los anchos dejan de
 *                sumar múltiplo de tres y vuelve a abrirse el hueco.
 *
 *   `acento`     lleva fondo celeste tenue y borde celeste, sin cambiar
 *                de tamaño. Sirve para señalar un beneficio de otra
 *                naturaleza sin tocar la grilla. Admite además una `nota`
 *                bajo el título que explique por qué está separado.
 */
export default function Beneficios({ items }) {
  /* Con un numero impar de tarjetas y ninguna destacada, la ultima queda
     sola en su fila, arrinconada a un costado. Pasa en /instituto, que
     muestra tres.

     Se ensancha la primera, que es lo mismo que hace la destacada cuando
     existe: 1 + 2, sin huecos. Donde ya hay una destacada no cambia nada,
     porque ella sola cierra la grilla. */
  const hayDestacado = items.some((item) => item.destacado);
  const ensancharPrimera = !hayDestacado && items.length % 2 === 1;

  return (
    <ul className={estilos.grilla}>
      {items.map((item, indice) => {
        const Icono = iconos[item.icono] ?? IconoCamara;
        const ancha = item.destacado || (ensancharPrimera && indice === 0);

        return (
          <Reveal
            as="li"
            key={item.titulo}
            demora={indice * 60}
            className={ancha ? estilos.doble : undefined}
          >
            <div
              className={[
                estilos.tarjeta,
                item.acento ? estilos.tarjetaAcento : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span className={estilos.icono}>
                <Icono width={20} height={20} />
              </span>
              <div className={estilos.cuerpo}>
                <h3 className={estilos.titulo}>{item.titulo}</h3>
                {/* Debajo del título y no encima: primero se lee qué es,
                    y después el matiz que lo distingue. */}
                {item.nota && <p className={estilos.nota}>{item.nota}</p>}
                <p className={estilos.texto}>{item.texto}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
