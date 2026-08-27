import { site } from "./site";
import { cursos, valorPublicable } from "./courses";

/**
 * Preguntas frecuentes.
 *
 * Todas las respuestas salen de datos ya confirmados: los Términos y
 * Condiciones de cada curso, la información de cursada y los datos
 * institucionales. No se inventa ninguna.
 *
 * Además de resolverle la duda a quien las lee, se declaran como FAQPage
 * en los datos estructurados: Google puede mostrarlas desplegables dentro
 * del propio resultado de búsqueda. Es lo que mejor funciona para este
 * tipo de negocio, porque la gente busca en forma de pregunta —"¿hace
 * falta tener cámara para estudiar fotografía?"— y no por palabra suelta.
 *
 * Cada respuesta es texto plano a propósito: así se puede reutilizar tal
 * cual en el JSON-LD, que no admite marcado.
 */

const inicial = cursos.find((c) => c.slug === "inicial");
const profesional = cursos.find((c) => c.slug === "profesional");

export const preguntas = [
  {
    pregunta: "¿Necesito tener cámara para empezar?",
    respuesta:
      "No. La escuela presta cámaras y lentes durante las clases, sin costo adicional, así que podés arrancar sin haber invertido en equipo. Recién cuando sepas qué tipo de fotografía te interesa vas a saber qué conviene comprar.",
  },
  {
    pregunta: "¿Hace falta saber algo de fotografía para el Curso Inicial?",
    respuesta:
      "No hace falta ningún conocimiento previo. El Curso Inicial arranca desde los fundamentos —cámara, exposición, obturador, diafragma e ISO— y avanza hasta la composición, la iluminación y la edición.",
  },
  {
    pregunta: "¿Cuánto dura cada curso y con qué frecuencia se cursa?",
    respuesta: [
      inicial &&
        `El ${inicial.nombre} dura ${valorPublicable(inicial.duracion)} y se cursa una vez por semana, tres horas.`,
      profesional &&
        `El ${profesional.nombre} dura ${valorPublicable(profesional.duracion)}, también una vez por semana.`,
      "Quien hace los dos niveles completa la Carrera de Fotografía, que son dos años.",
    ]
      .filter(Boolean)
      .join(" "),
  },
  {
    pregunta: "¿Puedo hacer el Curso Profesional sin haber hecho el Inicial?",
    respuesta:
      "No. El Curso Profesional requiere tener el Curso Inicial completo, porque parte de esos contenidos como base y no los repasa. Si hiciste un curso equivalente en otro lado, escribinos por WhatsApp y lo vemos.",
  },
  {
    pregunta: "¿Recibo un certificado al terminar?",
    respuesta: [
      inicial?.certificacion,
      profesional?.certificacion,
    ]
      .filter(Boolean)
      .join(" "),
  },
  {
    pregunta: "¿Cómo me inscribo?",
    respuesta:
      "Escribinos por WhatsApp contándonos qué curso te interesa. Te confirmamos la disponibilidad del día y horario que quieras, te enviamos las condiciones de cursada para que las leas y aceptes, y completás tus datos en un formulario. La inscripción queda cerrada cuando nos enviás el comprobante de pago.",
  },
  {
    pregunta: "¿Dónde queda la escuela?",
    respuesta: `Estamos en ${site.direccion.calle}, ${site.direccion.localidad}, partido de ${site.direccion.partido}, provincia de ${site.direccion.provincia}. ${site.direccion.accesibilidad} Atendemos ${site.atencion.dias.toLowerCase()} de ${site.atencion.horario}.`,
  },
  {
    pregunta: "¿Las clases son presenciales?",
    respuesta:
      "Sí, la cursada es presencial en nuestra sede de Castelar, con prácticas en el estudio y salidas fotográficas. Solo pasaríamos a modalidad online si una circunstancia externa impidiera el dictado presencial.",
  },
  {
    pregunta: "¿Cuántos alumnos hay por clase?",
    respuesta:
      "Trabajamos con grupos reducidos para que cada alumno reciba atención del docente y correcciones sobre sus propios trabajos. Para abrir una comisión necesitamos un cupo mínimo; si no se completa, el inicio puede posponerse y podés pasarte a otro día y horario disponible.",
  },
  {
    pregunta: "¿Qué pasa si falto a una clase?",
    respuesta:
      "Las clases no se recuperan y la inasistencia no modifica el valor de la cursada. Para acceder al certificado hace falta cumplir con el 80% de asistencia.",
  },
];

/*
 * PENDIENTE_CLIENTE — preguntas que la gente hace y que hoy no podemos
 * responder, porque el sitio no tiene esos datos:
 *
 *   ¿Cuánto sale?           No hay precios cargados. Habría que definir si
 *                           se publican o si se derivan a WhatsApp.
 *   ¿Cuándo empiezan?       Falta la fecha de inicio de cada camada.
 *   ¿Qué días se cursa el
 *   Curso Profesional?      Faltan sus días y horarios.
 *   ¿Puedo entrar con el
 *   ciclo empezado?         Existe el Curso Inicial Avanzado justamente
 *                           para eso, pero no está explicado en el sitio.
 *
 * Son cuatro de las dudas más habituales antes de inscribirse: conviene
 * sumarlas apenas estén los datos.
 */

export const hayPreguntas = preguntas.length > 0;
