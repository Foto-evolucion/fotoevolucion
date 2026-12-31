/**
 * Datos institucionales. Todo lo que el cliente puede querer cambiar
 * sin tocar una sola línea de componente vive acá.
 *
 * PENDIENTE_CLIENTE marca los datos que todavía no nos pasaron.
 */

/**
 * Año en que arrancó la escuela, que es también el año desde el que Omar
 * enseña: la escuela confirmó que para ellos es el mismo dato y no
 * distinguen entre una cosa y la otra.
 *
 * Es el único número que hay que tocar. Todos los "X años" del sitio
 * salen de acá y se recalculan solos cada 1 de enero, así que nadie tiene
 * que acordarse de revisarlos.
 */
export const ENSENANDO_DESDE = 1991;

/**
 * Mes del aniversario, del 1 al 12.
 *
 * En null la cuenta va por año calendario, que es lo habitual cuando una
 * institución comunica su trayectoria. Si algún día quieren precisión —que
 * el número suba recién en el mes exacto y no el 1 de enero— alcanza con
 * poner el mes acá.
 */
const MES_ANIVERSARIO = null;

export const aniosTrayectoria = () => {
  const hoy = new Date();
  const anios = hoy.getFullYear() - ENSENANDO_DESDE;

  if (MES_ANIVERSARIO && hoy.getMonth() + 1 < MES_ANIVERSARIO) {
    return anios - 1;
  }

  return anios;
};

/**
 * Año de fundación, para los datos estructurados. Coincide con el
 * anterior: la escuela no distingue entre su trayectoria y la de Omar.
 */
export const ANIO_FUNDACION = ENSENANDO_DESDE;

/*
 * La direccion de correo, partida en dos.
 *
 * Ver components/ui/Mail.js: entre las dos partes no hay ninguna arroba
 * hasta que el navegador las junta, asi que el patron que buscan los
 * cosechadores no existe en nada de lo que se sirve.
 */
const CORREO = { usuario: "foto-escuela", dominio: "hotmail.com" };

/**
 * El descuento de la promoción, en por ciento.
 *
 * Un solo número para los dos lugares donde el porcentaje se ve: el
 * botón celeste de la portada, acá abajo en `site.promocion`, y la chapa
 * sobre la foto del Curso Inicial, en `courses.js`.
 *
 * Los dos textos están escritos distinto a propósito —en la ficha del
 * curso va en mayúsculas y en la portada no—, porque así lo escribe la
 * maqueta de la diseñadora. Lo que no puede estar en dos lados es el
 * número: antes lo estaba, y cambiarlo en uno solo dejaba el sitio
 * anunciando dos descuentos distintos.
 *
 * Se espera que la escuela lo cambie seguido. Ver el README.
 */
export const DESCUENTO = 56;

export const site = {
  nombre: "Foto Evolución",
  nombreLargo: "Foto Evolución — Escuela de Fotografía",
  /* Se usa como description de la portada, en Open Graph y en los datos
     estructurados. Bajo los 160 caracteres, que es lo que Google llega a
     mostrar antes de cortar. */
  descripcion:
    "Escuela de fotografía en Morón, zona oeste del Gran Buenos Aires. Curso Inicial, Profesional y Carrera, con clases prácticas y grupos reducidos.",

  /* El dominio ya no es un pendiente: es `fotoevolucion.com.ar`, a
     nombre de Omar en NIC.ar, consultado el 27/12/2026. Acá decía
     «PENDIENTE_CLIENTE: dominio definitivo» de cuando no se sabía.

     Lo que sí queda por decidir es **con `www` o sin**. Los dos
     resuelven y el servidor viejo no unifica: cada uno se queda en el
     que entró. De este valor salen las canónicas, el sitemap y los datos
     estructurados, así que el día del lanzamiento hay que elegir uno,
     cargarlo en `NEXT_PUBLIC_SITIO` y que Vercel redirija el otro. Si
     quedan los dos sirviendo lo mismo, Google ve dos sitios iguales.

     **Resuelto el 31/12/2026: queda `www`.** Vercel lo configuró así y
     el usuario lo dio por bueno; entrando sin `www` redirige.

     La barra final se saca acá y no se confía en que esté bien escrita
     en Vercel. Pasó: la variable se cargó con barra y el sitemap salió
     con direcciones del tipo `.../​/cursos`, con doble barra, que para
     Google son páginas distintas de las buenas. Es un error invisible
     —el sitio se ve perfecto— y lo comete cualquiera al pegar una
     dirección del navegador, que siempre la trae. */
  url: (process.env.NEXT_PUBLIC_SITIO || "https://www.fotoevolucion.com.ar")
    .trim()
    .replace(/\/+$/, ""),

  direccion: {
    calle: "República Oriental del Uruguay 27",
    localidad: "Morón",
    partido: "Morón",
    provincia: "Buenos Aires",
    pais: "Argentina",
    codigoPostal: "B1708JFA",
    /* Coordenadas del domicilio, para centrar el mapa en la puerta y no
       en el centro del barrio. Salen del pin de la dirección en Google
       Maps: en esas URL el punto real va al final, en `!3d` y `!4d`; el
       par que sigue a la arroba es solo el centro del encuadre.

       Comprobado el 2026-12-28: la ficha de la escuela en Google ya
       está en el domicilio nuevo —figura «República Oriental del
       Uruguay 27»— y su pin cae en el mismo punto que estas
       coordenadas. Antes no era así, y por eso acá dice «las de la
       dirección, no las de la ficha»: ahora dan lo mismo.

       Las usan los datos estructurados y el enlace a Google Maps. El
       mapa que se ve en pantalla no las lee: va por `mapaIncrustado`,
       que es el incrustado de la ficha. */
    lat: -34.6486826,
    lng: -58.6174784,
    /** Dato de accesibilidad: se comunica en Contacto, en el pie, junto
        al mapa y en las preguntas frecuentes. Vacío no se muestra en
        ninguno de los cuatro.

        Confirmado por la escuela el 2026-12-18: el local nuevo también
        es un primer piso por escalera. Estuvo vacío un tiempo justamente
        para no dar por hecho que se repetía el del domicilio anterior. */
    accesibilidad: "1er piso por escalera",
  },

  /* Se arma con las dos partes de arriba. No va escrita entera a
     proposito: este archivo lo importan componentes que corren en el
     navegador, asi que la direccion terminaba en los bundles de
     JavaScript, donde un cosechador la levanta igual que del HTML. */
  email: `${CORREO.usuario}@${CORREO.dominio}`,

  /** Confirmado en los Términos y Condiciones. */
  atencion: {
    dias: "Lunes a jueves",
    horario: "16:30 a 20:30",
    nota: "También durante el horario de cada curso.",
  },

  /** Cantidad de alumnos que pasaron por la escuela, para la cifra del
      hero. Los años de trayectoria no están acá porque se calculan
      solos, con `aniosTrayectoria()`.

      El número viene del diseño de diciembre de 2026. Es una afirmación
      pública y envejece: conviene repasarla con la escuela cada tanto. */
  alumnos: 6000,

  /** La promoción vigente, que en el diseño nuevo es el botón celeste
      del hero —antes era la marquesina de arriba de todo—.

      Con `etiqueta` vacía el botón no aparece y el hero queda con un
      solo llamado a la acción. El porcentaje sale de `DESCUENTO`, acá
      arriba. */
  promocion: {
    etiqueta: `Aprovechá ${DESCUENTO}% off en la inscripción`,
    href: "/cursos/inicial",
  },

  redes: {
    instagram: "https://www.instagram.com/fotoevolucion/",
    facebook: "https://www.facebook.com/Fotoevolucion",
    /* No tienen canal de YouTube. Si algún día abren uno, con cargar la
       URL acá aparece el ícono, que ya está hecho. */
    youtube: "",
  },

  /**
   * Ficha de la escuela en Google Maps.
   *
   * Es el negocio, no la dirección: abre con el nombre, la foto propia,
   * los horarios y las opiniones. Un enlace a la calle sola muestra un
   * pin genérico.
   *
   * OJO al editarla: lo que va después de `data=` no es texto libre,
   * son campos con un contador de cuántos elementos siguen. Recortarle
   * un pedazo deja el contador mintiendo y Google devuelve un error.
   * Ya pasó: para el enlace a las opiniones hay una URL completa
   * aparte, en content/reviews.js, en vez de agregarle un sufijo a
   * esta.
   *
   * Sin los parámetros de sesión (`entry`, `g_ep`) que Google agrega al
   * copiar desde el navegador: esos sí se pueden quitar, porque van
   * después del `?` y no forman parte de la estructura.
   */
  /* Apunta a la ficha del negocio, no a una dirección: así abre con el
     nombre de la escuela, sus fotos, sus horarios y sus opiniones, en
     vez de un pin suelto sobre la calle.

     Las coordenadas que van después de la arroba deciden dónde se
     centra el mapa al abrirlo, y son las de Morón. */
  fichaGoogle:
    "https://www.google.com/maps/place/Foto+Evoluci%C3%B3n+-+Escuela+de+Fotograf%C3%ADa/@-34.6486826,-58.6200533,17z/data=!3m1!4b1!4m6!3m5!1s0x95bcbf51388fe651:0x42632d05429719c!8m2!3d-34.6486826!4d-58.6174784!16s%2Fg%2F11b5w1ntrs",

  /**
   * El mapa que se ve en pantalla, en el pie y en /contacto.
   *
   * Es el incrustado que da Google en «Compartir → Insertar un mapa»
   * sobre la ficha de la escuela, y es el mismo que trae el diseño de
   * la diseñadora. Muestra el pin con el nombre de la escuela al lado,
   * que es lo que lo distingue del incrustado por coordenadas: ese pone
   * un pin mudo.
   *
   * Dos partes importan si alguna vez hay que rehacerlo. El `!1s…`
   * lleva el identificador del lugar —el mismo de `fichaGoogle`— y es
   * lo que trae el nombre y las opiniones. El `!2d` y el `!3d` son la
   * longitud y la latitud del encuadre, y acá están puestas en las de
   * Morón: el enlace que da Google todavía venía con las del domicilio
   * anterior.
   *
   * Vacío, no se dibuja ningún mapa y queda el enlace a Google Maps,
   * que sabe llegar igual.
   */
  mapaIncrustado:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1641.1041865413538!2d-58.6174784!3d-34.6486826!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcbf51388fe651%3A0x42632d05429719c!2sFoto%20Evoluci%C3%B3n%20-%20Escuela%20de%20Fotograf%C3%ADa!5e0!3m2!1ses!2sar!4v1730057368087!5m2!1ses!2sar",
};

/**
 * El número vive en variable de entorno, nunca en el código.
 * Si falta, los botones de WhatsApp caen a /contacto en vez de romperse.
 */
export const whatsappNumero = process.env.NEXT_PUBLIC_WHATSAPP || "";

/**
 * Enlace para "cómo llego": abre la ficha de la escuela en Google Maps,
 * y en el celular directamente la app.
 *
 * Va a la ficha del negocio y no a la dirección: así aparece con su
 * nombre, su foto y sus horarios, en vez de un pin genérico sobre la
 * calle.
 */
export const comoLlegar = () => site.fichaGoogle;

/* Lo que se dibuja en pantalla. `site.email` queda para el servidor, que
   lo necesita entero para saber a donde mandar los formularios. */
export const emailPartes = CORREO;
