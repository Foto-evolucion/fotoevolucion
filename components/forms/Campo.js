import estilos from "./Campo.module.css";

/**
 * Campo de formulario con etiqueta real.
 *
 * En el boceto los <label> no tenían `for` ni los inputs `id`, así que
 * tocar la etiqueta no enfocaba el campo y los lectores de pantalla no
 * sabían qué se estaba pidiendo. Acá quedan asociados.
 *
 * El error se anuncia con aria-describedby y role="alert", y el campo se
 * marca con aria-invalid para que la ayuda técnica lo comunique.
 */
export default function Campo({
  id,
  etiqueta,
  tipo = "text",
  valor,
  onChange,
  error,
  ayuda,
  multilinea = false,
  requerido = false,
  ...props
}) {
  const idError = `${id}-error`;
  const idAyuda = `${id}-ayuda`;

  const descrito =
    [error ? idError : null, ayuda ? idAyuda : null].filter(Boolean).join(" ") ||
    undefined;

  const comunes = {
    id,
    name: id,
    value: valor,
    onChange,
    required: requerido,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": descrito,
    className: `${estilos.control} ${error ? estilos.conError : ""}`,
    ...props,
  };

  return (
    <div className={estilos.campo}>
      <label className={estilos.etiqueta} htmlFor={id}>
        {etiqueta}
        {requerido && (
          <span className={estilos.requerido} aria-hidden="true">
            *
          </span>
        )}
      </label>

      {multilinea ? (
        <textarea rows={5} {...comunes} />
      ) : (
        <input type={tipo} {...comunes} />
      )}

      {ayuda && !error && (
        <p id={idAyuda} className={estilos.ayuda}>
          {ayuda}
        </p>
      )}

      {error && (
        <p id={idError} className={estilos.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
