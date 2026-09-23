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
      "No. La escuela presta cámaras y lentes durante las clases, sin costo adicional, y además tenemos un estudio completamente equipado para las producciones. Así que podés arrancar sin haber invertido en equipo. Recién cuando sepas qué tipo de fotografía te interesa vas a poder pedirle al profesor que te asesore para comprar el tuyo.",
  },
  {
    pregunta: "¿Hace falta saber algo de fotografía para el Curso Inicial?",
    respuesta:
      "No hace falta ningún conocimiento previo. El Curso Inicial arranca desde los fundamentos (cámara, exposición, obturador, diafragma e ISO) y avanza hasta la composición, la iluminación y la edición, y más contenidos que podés ver solicitando el programa completo.",
  },
  {
    pregunta: "¿Cuánto dura cada curso y con qué frecuencia se cursa?",
    /* Las duraciones se leen de content/courses.js: cambiando la ficha
       del curso, esta respuesta se actualiza sola.

       La camada que arranca a mitad de año dura menos. No se pone un
       segundo número a propósito: sería otro dato para mantener al día
       y cambia según cuántas clases queden. */
    respuesta: [
      inicial &&
        `El ${inicial.nombre} dura ${valorPublicable(inicial.duracion)} y se cursa una vez por semana, tres horas.`,
      profesional &&
        `El ${profesional.nombre} dura ${valorPublicable(profesional.duracion)}, también una vez por semana.`,
      "Quien hace los dos niveles completa la Carrera de Fotografía, que son dos años.",
      "Si entrás en la camada que arranca a mitad de año, el ciclo es más corto: escribinos y te decimos cuántas clases quedan.",
    ]
      .filter(Boolean)
      .join(" "),
  },
  {
    pregunta: "¿Puedo hacer el Curso Profesional sin haber hecho el Inicial?",
    respuesta:
      "El Curso Profesional requiere tener los conocimientos que aprendés en el Curso Inicial, ya que son correlativos: de lo contrario te perderías temas y prácticas importantes. Si hiciste un curso en otro lado, escribinos por WhatsApp para poder verificarlo.",
  },
  {
    pregunta: "¿Recibo un certificado al terminar?",
    /* Condiciones textuales de la escuela, confirmadas el 28/08.
       Es la única respuesta con estructura interna, así que además del
       texto plano lleva `detalle`. Ver la nota al pie del archivo. */
    respuesta:
      "Podés recibir tu Diploma de Fotógrafo/a Profesional si terminás la carrera completa, o el certificado de aprobación o de asistencia si hacés únicamente el Curso Inicial. Para el Curso Inicial hace falta: 80% de asistencia, aprobar los trabajos requeridos y tener pago el total del curso en tiempo y forma. Si no tenés los trabajos aprobados podés pedir un certificado de asistencia, siempre que hayas cumplido con la asistencia y el pago total del curso. Para el Curso Profesional o la carrera completa hace falta: 80% de asistencia, tener pago el total del curso (10 cuotas), entregar y aprobar los trabajos prácticos que indique el profesor, y aprobar el examen teórico final. Si no cumplís las condiciones podés pedir un certificado de asistencia, siempre que hayas cumplido con la asistencia y el pago total del curso.",
    detalle: {
      intro:
        "Podés recibir tu Diploma de Fotógrafo/a Profesional si terminás la carrera completa, o el certificado de aprobación o de asistencia si hacés únicamente el Curso Inicial, cumpliendo con estas condiciones:",
      bloques: [
        {
          titulo: "Curso Inicial",
          puntos: [
            "80% de asistencia.",
            "Aprobar los trabajos requeridos.",
            "Tener pago el total del curso en tiempo y forma.",
          ],
          nota: "Si no tenés los trabajos aprobados podés pedir un certificado de asistencia, siempre que hayas cumplido con la asistencia y el pago total del curso.",
        },
        {
          titulo: "Curso Profesional o carrera completa",
          puntos: [
            "80% de asistencia.",
            "Tener pago el total del curso (10 cuotas).",
            "Entregar y aprobar los trabajos prácticos que indique el profesor.",
            "Aprobar el examen teórico final.",
          ],
          nota: "Si no cumplís las condiciones podés pedir un certificado de asistencia, siempre que hayas cumplido con la asistencia y el pago total del curso.",
        },
      ],
    },
  },
  {
    pregunta: "¿Cómo me inscribo?",
    respuesta:
      "Escribinos por WhatsApp contándonos qué curso te interesa. Te confirmamos la disponibilidad del día y horario que quieras, te enviamos las condiciones de cursada para que las leas y aceptes, y completás tus datos en un formulario. Tu cupo queda reservado cuando completás tus datos y nos enviás el comprobante de pago.",
  },
  {
    pregunta: "¿Dónde queda la escuela?",
    /* La nota de accesibilidad se suma solo si está cargada: sin el
       filtro, cuando falta queda un espacio doble en mitad de la
       respuesta. */
    respuesta: [
      /* El partido se nombra solo si es otro que la localidad: con la
         escuela en Morón, "Morón, partido de Morón" sobra. */
      [
        `Estamos en ${site.direccion.calle}, ${site.direccion.localidad}`,
        site.direccion.partido !== site.direccion.localidad
          ? `, partido de ${site.direccion.partido}`
          : "",
        `, provincia de ${site.direccion.provincia}.`,
      ].join(""),
      site.direccion.accesibilidad,
      `Atendemos ${site.atencion.dias.toLowerCase()} de ${site.atencion.horario}.`,
    ]
      .filter(Boolean)
      .join(" "),
  },
  {
    pregunta: "¿Las clases son presenciales?",
    respuesta:
      "Sí, la cursada es 100% presencial, con prácticas en el estudio, clases teóricas y salidas fotográficas.",
  },
  {
    pregunta: "¿Cuántos alumnos hay por clase?",
    respuesta:
      "Trabajamos con grupos reducidos para que cada alumno reciba atención del docente y correcciones sobre sus propios trabajos.",
  },
];


/*
 * PENDIENTE_CLIENTE — dos preguntas que la gente hace y que hoy no
 * podemos responder, porque falta el dato:
 *
 *   ¿Cuándo empiezan?       Falta la fecha de inicio de cada camada.
 *   ¿Qué días se cursa el
 *   Curso Profesional?      Faltan sus días y horarios.
 *
 * Resueltas por el cliente el 29/08:
 *
 *   Los precios NO se publican. Si más adelante se quiere, alcanza con
 *   una pregunta que derive a WhatsApp: hoy no hay ninguna sobre
 *   precios, y "cuánto sale" es la duda más frecuente.
 *
 *   El Curso Inicial Avanzado NO se publica: es manejo interno de la
 *   escuela. Su página de inscripción existe pero no se indexa ni se
 *   enlaza, así que solo llega quien recibe el link.
 */

export const hayPreguntas = preguntas.length > 0;
