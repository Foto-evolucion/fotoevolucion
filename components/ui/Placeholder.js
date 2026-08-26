import { IconoCamara } from "./Iconos";
import estilos from "./Placeholder.module.css";

/**
 * Hueco de una imagen que todavía no llegó.
 *
 * Va sobre fondo oscuro a propósito. La primera versión usaba el gris
 * claro de las superficies con el texto en celeste, y el nombre de la
 * imagen quedaba a 1,93:1 de contraste: ilegible. Sobre el negro de
 * marca, el blanco da 11:1 y el celeste 5,8:1.
 *
 * Muestra la descripción de la foto antes que su clave técnica: quien
 * revisa la maqueta necesita saber *qué* foto va ahí, y recién después
 * dónde cargarla.
 */
export default function Placeholder({ descripcion, clave, ancho, alto, nota }) {
  return (
    <div className={estilos.hueco}>
      <span className={estilos.icono}>
        <IconoCamara width={28} height={28} />
      </span>

      {descripcion && <p className={estilos.descripcion}>{descripcion}</p>}

      <span className={estilos.pie}>
        {clave && <code className={estilos.clave}>{clave}</code>}
        {ancho && alto && (
          <span className={estilos.medida}>
            {ancho}×{alto}
          </span>
        )}
      </span>

      {nota && <span className={estilos.nota}>{nota}</span>}
    </div>
  );
}
