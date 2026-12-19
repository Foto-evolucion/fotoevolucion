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
  /* El campo sigue siendo obligatorio para el navegador y para quien
     use un lector de pantalla; esto solo decide si además lleva el
     asterisco a la vista. Se apaga donde el único campo que no lo es ya
     viene rotulado como opcional: ahí la marca en los otros cuatro no
     agrega nada. */
  marcaRequerido = true,
  opcional = false,
  reservaError = false,
  filas = 5,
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
        {requerido && marcaRequerido && (
          <span className={estilos.requerido} aria-hidden="true">
            *
          </span>
        )}
        {/* Decirlo con todas las letras y no con la ausencia del
            asterisco: así se entiende sin tener que comparar este
            campo con los de al lado. */}
        {opcional && !requerido && (
          <em className={estilos.opcional}> (opcional)</em>
        )}
      </label>

      {multilinea ? (
        <textarea rows={filas} {...comunes} />
      ) : (
        <input type={tipo} {...comunes} />
      )}

      {ayuda && !error && (
        <p id={idAyuda} className={estilos.ayuda}>
          {ayuda}
        </p>
      )}

      {error ? (
        <p id={idError} className={estilos.error} role="alert">
          {error}
        </p>
      ) : (
        /* Con `reservaError`, el renglón del mensaje queda guardado aunque
           no haya nada que decir: así el formulario no pega un salto
           cuando aparece el primer error y todo lo de abajo se corre. */
        reservaError && <p className={estilos.hueco} aria-hidden="true" />
      )}
    </div>
  );
}
