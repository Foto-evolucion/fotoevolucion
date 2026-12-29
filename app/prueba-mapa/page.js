import { site } from "@/content/site";
import { MarcoQueRecarga, MarcoConPulso } from "./Remedios";
import estilos from "./prueba.module.css";

/*
  Página de diagnóstico, temporal.

  El mapa se dibuja chico y arrinconado en el teléfono del cliente, y
  acá no hay forma de reproducirlo: el banco de medición emulado
  dibuja mal CUALQUIER marco de otro dominio —se comprobó con
  OpenStreetMap y hasta con una página de error de Google—, así que no
  sirve para esto. La única máquina donde el problema es real es el
  teléfono, así que la prueba va al teléfono.

  Cada caso cambia una sola cosa. Lo que se busca es cuál de los siete
  llena su marco. El 6 dice si el problema es de Google o de cualquier
  marco, y el 7 es la salida de emergencia por si ninguno anda.

  Se borra en cuanto esté resuelto. No se indexa.
*/

export const metadata = {
  title: "Prueba del mapa",
  robots: { index: false, follow: false },
};

const PB = site.mapaIncrustado;

const CASOS = [
  {
    n: 1,
    titulo: "Como está hoy",
    marco: "marco",
    props: { loading: "lazy" },
  },
  {
    n: 2,
    titulo: "Sin carga diferida",
    marco: "marco",
    props: {},
  },
  {
    n: 3,
    titulo: "Sin recorte ni esquinas",
    marco: "marcoPlano",
    props: {},
  },
  {
    n: 4,
    titulo: "Con medidas en el atributo",
    marco: "marco",
    props: { width: 350, height: 200 },
  },
  {
    n: 5,
    titulo: "Marco por proporción",
    marco: "marcoProporcion",
    props: {},
  },
];

export default function PruebaMapa() {
  return (
    <main className={estilos.pagina}>
      <h1>Prueba del mapa</h1>
      <p className={estilos.ayuda}>
        Sacá una captura de la página entera, o de a dos casos, y mandámela.
        Lo que miro es cuáles llenan el recuadro gris y cuáles dibujan el
        mapa chico en una esquina.
      </p>

      {CASOS.map((caso) => (
        <section key={caso.n} className={estilos.caso}>
          <h2>
            {caso.n}. {caso.titulo}
          </h2>
          <div className={estilos[caso.marco]}>
            <iframe
              src={PB}
              title={`Caso ${caso.n}`}
              referrerPolicy="no-referrer-when-downgrade"
              {...caso.props}
            />
          </div>
        </section>
      ))}

      <section className={estilos.caso}>
        <h2>6. El mapa, vuelto a pedir al final</h2>
        <p className={estilos.nota}>
          Mismo mapa de Google, pero se vuelve a cargar cuando la página ya
          se acomodó.
        </p>
        <MarcoQueRecarga n={6} />
      </section>

      <section className={estilos.caso}>
        <h2>7. El mapa, con un pulso de tamaño</h2>
        <p className={estilos.nota}>
          Mismo mapa de Google. Al segundo y medio se le mueve el ancho un
          píxel y vuelve, para obligarlo a redibujarse.
        </p>
        <MarcoConPulso n={7} />
      </section>

      <section className={estilos.caso}>
        <h2>8. Otro mapa que no es de Google</h2>
        <p className={estilos.nota}>
          Si este también sale chico, el problema no es de Google sino de
          cualquier marco.
        </p>
        <div className={estilos.marco}>
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=-58.624%2C-34.652%2C-58.611%2C-34.645&amp;layer=mapnik&amp;marker=-34.6486826%2C-58.6174784"
            title="Caso 8"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <section className={estilos.caso}>
        <h2>9. Marco del propio sitio</h2>
        <p className={estilos.nota}>
          Acá adentro va una página nuestra, no un mapa. Si esta sale bien y
          las de arriba no, el problema es de los marcos de otro dominio.
        </p>
        <div className={estilos.marco}>
          <iframe src="/prueba-mapa/adentro" title="Caso 9" />
        </div>
      </section>
    </main>
  );
}
