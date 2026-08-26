import Link from "next/link";
import estilos from "./Boton.module.css";

/**
 * Botón y enlace-botón con la misma apariencia.
 *
 * Elige el elemento correcto según el uso: `href` interno → Link,
 * `href` externo → <a>, sin href → <button> real. Nunca un div
 * disfrazado, así el teclado y los lectores de pantalla funcionan solos.
 *
 * variante: "solido" (celeste) | "contorno" | "inverso" (sobre negro)
 */
export default function Boton({
  children,
  href,
  variante = "solido",
  tamano = "normal",
  className = "",
  ...props
}) {
  const clases = [
    estilos.boton,
    estilos[variante],
    tamano === "grande" ? estilos.grande : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (!href) {
    return (
      <button className={clases} {...props}>
        {children}
      </button>
    );
  }

  const esExterno = href.startsWith("http") || href.startsWith("mailto:");

  if (esExterno) {
    return (
      <a
        className={clases}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={clases} href={href} {...props}>
      {children}
    </Link>
  );
}
