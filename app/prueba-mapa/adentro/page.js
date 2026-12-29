/* Lo que se ve adentro del marco del caso 7: una cuadrícula que deja ver
   de un vistazo si el marco se dibujó a su tamaño o encogido. Temporal,
   se borra con la página de prueba. */

export const metadata = {
  title: "Adentro del marco",
  robots: { index: false, follow: false },
};

export default function Adentro() {
  return (
    <div
      style={{
        minHeight: "100vh",
        margin: 0,
        display: "grid",
        placeItems: "center",
        backgroundColor: "#47aee9",
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,.35) 0 1px, transparent 1px 40px), repeating-linear-gradient(0deg, rgba(255,255,255,.35) 0 1px, transparent 1px 40px)",
        color: "#fff",
        font: "700 16px/1.3 system-ui, sans-serif",
        textAlign: "center",
      }}
    >
      Marco del propio sitio
    </div>
  );
}
