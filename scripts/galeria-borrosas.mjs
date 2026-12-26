/**
 * Genera las miniaturas borrosas de la galería.
 *
 * Cada foto se reduce a doce píxeles y se guarda como data URL. Next las
 * pinta estiradas y desenfocadas mientras baja la foto de verdad, así el
 * mosaico nunca muestra huecos vacíos. Las veinticuatro juntas pesan
 * tres kilobytes: menos que una sola foto a cualquier tamaño.
 *
 * Se corre a mano cuando cambian las fotos:
 *
 *     npm run borrosas
 *
 * No va en el build: el resultado se commitea, así nadie necesita sharp
 * para compilar el sitio.
 */
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const CARPETA = "public/images/galeria";
const SALIDA = "content/galeria-borrosas.js";
const LADO = 12;

const archivos = readdirSync(CARPETA)
  .filter((nombre) => /\.(jpe?g|png|webp)$/i.test(nombre))
  .sort();

const lineas = [];
for (const archivo of archivos) {
  const datos = await sharp(join(CARPETA, archivo))
    .resize(LADO, LADO, { fit: "inside" })
    .webp({ quality: 35 })
    .toBuffer();
  lineas.push(
    `  "${archivo}":\n    "data:image/webp;base64,${datos.toString("base64")}",`
  );
}

const contenido = `/**
 * Miniaturas borrosas de la galería, una por foto.
 *
 * ESTE ARCHIVO SE GENERA. No se edita a mano: se corre \`npm run borrosas\`
 * cuando cambian las fotos de public/images/galeria/.
 *
 * Son de doce píxeles de lado. Next las estira y las desenfoca mientras
 * baja la foto de verdad, para que el mosaico no muestre huecos.
 */
export const borrosas = {
${lineas.join("\n")}
};
`;

writeFileSync(SALIDA, contenido);
console.log(`${archivos.length} miniaturas en ${SALIDA}`);
