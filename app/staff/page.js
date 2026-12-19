import EscenarioStaff from "@/components/people/EscenarioStaff";
import DatosEstructurados from "@/components/DatosEstructurados";
import Migas from "@/components/layout/Migas";
import { equipoDocente } from "@/lib/structured-data";
import { staff } from "@/content/personas";
import estilos from "./staff.module.css";

/* Esta metadata es la que ya estaba y se conserva tal cual: el diseño
   cambia lo que se ve, no cómo aparece la página en Google. */
export const metadata = {
  title: "Staff — Profesores de fotografía",
  description:
    "El staff de Foto Evolución: fotógrafos profesionales en actividad que acompañan a cada alumno durante toda la cursada, en la escuela de Morón.",
  alternates: { canonical: "/staff" },
};

/**
 * El equipo.
 *
 * El diseño nuevo reemplaza la grilla de fichas por un escenario: una
 * foto grande con la ficha de quien esté elegido al lado, y el resto en
 * miniatura abajo. Toda esa parte es interactiva y vive en
 * `EscenarioStaff`; acá queda lo que no lo es.
 *
 * `<Migas>` va sin `visible`: no dibuja nada —el diseño no pone rastro
 * de navegación— pero sigue emitiendo el dato que hace que en Google el
 * resultado muestre «fotoevolucion.com.ar › staff» en vez de la URL
 * cruda.
 */
export default function PaginaStaff() {
  return (
    <main className={estilos.pagina}>
      <DatosEstructurados datos={equipoDocente()} />
      <Migas items={[{ href: "/staff" }]} />

      <div className={estilos.ancho}>
        <h1 className={estilos.titulo}>Staff</h1>
        <EscenarioStaff personas={staff} />
      </div>
    </main>
  );
}
