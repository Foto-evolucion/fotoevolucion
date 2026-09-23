import TituloSeccion from "@/components/ui/TituloSeccion";
import { IconoEscalera } from "@/components/ui/Iconos";
import { site } from "@/content/site";
import estilos from "./Ubicacion.module.css";

/**
 * Ubicación con mapa.
 *
 * En los bocetos había dos mapas distintos y ninguno era real: Instituto
 * tenía una caja vacía con un ícono, y Contacto una imagen decorativa con
 * un punto pulsante. Acá queda uno solo.
 *
 * El aviso de la escalera va como texto visible al lado del mapa, no
 * encima ni dentro: es información de accesibilidad y tiene que poder
 * leerse con un lector de pantalla, no depender de ver el mapa.
 *
 * El iframe se carga en diferido para no penalizar el LCP de la página.
 */
export default function Ubicacion({ compacto = false, tono = "claro" }) {
  const oscuro = tono === "oscuro";
  const { direccion, atencion } = site;
  const calleCargada = !direccion.calle.startsWith("PENDIENTE");

  const consulta = calleCargada
    ? `${direccion.calle}, ${direccion.localidad}, ${direccion.provincia}, ${direccion.pais}`
    : `${direccion.localidad}, ${direccion.provincia}, ${direccion.pais}`;

  /* Con coordenadas el mapa apunta a la puerta; sin ellas, cae al
     nombre de la localidad. */
  const punto =
    direccion.lat && direccion.lng
      ? `${direccion.lat},${direccion.lng}`
      : consulta;

  const mapa = `https://www.google.com/maps?q=${encodeURIComponent(
    punto
  )}&z=17&output=embed`;

  const contenido = (
    <>
      {!compacto && (
        <TituloSeccion
          eyebrow="Ubicación"
          titulo={`${direccion.localidad}, ${direccion.provincia}`}
          /* Sin nombrar la localidad: el título de acá arriba ya la dice,
             y la ficha de abajo la repite con la dirección completa. */
          bajada="Estamos a una cuadra y media de la estación."
          className={estilos.titulo}
        />
      )}

      <div className={estilos.bloque}>
        <div className={estilos.datos}>
          <div className={estilos.dato}>
            <h3 className={estilos.datoTitulo}>Dirección</h3>
            <p className={estilos.datoTexto}>
              {calleCargada ? direccion.calle : "Dirección a confirmar"}
              <br />
              {direccion.localidad}, {direccion.provincia}
            </p>
          </div>

          {/* El aviso entero se va si el dato no está cargado: un
              "Cómo se accede" sin respuesta no informa nada. */}
          {direccion.accesibilidad && (
            <div className={estilos.aviso}>
              <span className={estilos.avisoIcono}>
                <IconoEscalera width={22} height={22} />
              </span>
              <div>
                <h3 className={estilos.avisoTitulo}>Cómo se accede</h3>
                <p className={estilos.avisoTexto}>{direccion.accesibilidad}</p>
              </div>
            </div>
          )}

          <div className={estilos.dato}>
            <h3 className={estilos.datoTitulo}>Atención al público</h3>
            <p className={estilos.datoTexto}>
              {atencion.dias} de {atencion.horario}
              <br />
              <span className={estilos.datoNota}>{atencion.nota}</span>
            </p>
          </div>
        </div>

        <div className={estilos.mapa}>
          <iframe
            src={mapa}
            title={`Ubicación de ${site.nombre} en ${direccion.localidad}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </>
  );

  /* Sobre franja oscura el mapa, que es claro, resalta como una pieza
     propia en lugar de fundirse con el fondo de la página. */
  if (oscuro) {
    return (
      <section
        className={`${estilos.franjaOscura}`}
        data-tono="oscuro"
      >
        <div className="contenedor">{contenido}</div>
      </section>
    );
  }

  return (
    <section className={`contenedor ${estilos.seccion}`}>{contenido}</section>
  );
}
