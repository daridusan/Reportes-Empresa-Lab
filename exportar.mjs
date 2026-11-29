import { readFile, writeFile } from "node:fs/promises";
import { exportar } from "./src/exportar.js";

const [rol, formato, rutaConfig, salida, modo] = process.argv.slice(2);
if (!rol || !formato || !rutaConfig || !salida || (modo && modo !== "--reprocesar")) {
  throw new Error("Uso: node exportar.mjs ROL FORMATO CONFIG SALIDA [--reprocesar]");
}
const registros = JSON.parse(await readFile(new URL("./fixtures/reportes.json", import.meta.url)));
const config = JSON.parse(await readFile(rutaConfig));
await writeFile(salida, exportar({ registros, rol, formato, config, reprocesar: modo === "--reprocesar" }));
