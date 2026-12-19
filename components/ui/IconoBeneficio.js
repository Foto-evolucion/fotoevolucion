import estilos from "./IconoBeneficio.module.css";

/**
 * El ícono de un beneficio, tal como lo dibujó la diseñadora.
 *
 * Son los PNG del diseño, no dibujos nuestros. Van como máscara y no
 * como imagen: la silueta la pone el archivo y el color lo pone el CSS
 * con `currentColor`, así el mismo ícono sale oscuro sobre la ficha
 * gris de la rueda y celeste dentro del panel, sin tener dos archivos.
 *
 * El nombre sale de `content/beneficios.js`, de manera que la lista de
 * beneficios elige su ícono sin importar quién la dibuje.
 */
const ARCHIVOS = {
  certificado: "certificado.png",
  camara: "camara.png",
  apuntes: "apuntes.png",
  estudio: "estudio.png",
  seguimiento: "seguimiento.png",
};

export default function IconoBeneficio({ nombre, className = "" }) {
  const archivo = ARCHIVOS[nombre];
  if (!archivo) return null;

  return (
    <span
      className={`${estilos.icono} ${className}`}
      style={{ "--dibujo": `url(/images/iconos/${archivo})` }}
      aria-hidden="true"
    />
  );
}
