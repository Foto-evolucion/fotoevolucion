import Link from "next/link";
import Boton from "@/components/ui/Boton";
import estilos from "./not-found.module.css";

export const metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: true },
};

export default function NoEncontrada() {
  return (
    <section className={`contenedor ${estilos.pagina}`}>
      <p className={estilos.codigo}>404</p>
      <h1 className={estilos.titulo}>Esta página no existe</h1>
      <p className={estilos.texto}>
        Puede que el enlace esté viejo o que la dirección tenga un error de
        tipeo. Desde acá podés volver a encontrar lo que buscabas.
      </p>

      <div className={estilos.acciones}>
        <Boton href="/" tamano="grande">
          Ir al inicio
        </Boton>
        <Boton href="/cursos" variante="contorno" tamano="grande">
          Ver los cursos
        </Boton>
      </div>

      <p className={estilos.ayuda}>
        ¿Buscabas algo puntual?{" "}
        <Link className={estilos.enlace} href="/contacto">
          Escribinos
        </Link>{" "}
        y te orientamos.
      </p>
    </section>
  );
}
