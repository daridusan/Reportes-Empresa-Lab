import { test } from "node:test";
import assert from "node:assert/strict";
import { exportar } from "../src/exportar.js";

test("exportación habitual del analista", () => {
  const salida = exportar({
    registros: [{ id: "R-01", categoria: "ventas", notasInternas: "revisar" }],
    rol: "analista", formato: "json",
    config: { version: 2, orden: { campo: "id", direccion: "asc" } },
  });
  assert.deepEqual(JSON.parse(salida), [{ id: "R-01", categoria: "ventas" }]);
});
