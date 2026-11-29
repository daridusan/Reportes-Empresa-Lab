import { normalizar } from "./config.js";
import { camposPara, serializar } from "./serializadores.js";

function requiereRevision(nota) {
  return /\brevisar\b/i.test(nota);
}

export function exportar({ registros, rol, formato, config, reprocesar = false }) {
  const ajustes = normalizar(config);
  const signo = ajustes.orden.direccion === "asc" ? 1 : -1;
  const ordenados = [...registros].sort((a, b) => signo * (a.id > b.id ? 1 : a.id < b.id ? -1 : 0));
  const campos = camposPara(rol, formato, config.version);
  const filas = ordenados.map((registro) => {
    const fila = { id: registro.id, categoria: registro.categoria };
    if (campos.includes("requiereRevision")) {
      fila.requiereRevision = requiereRevision(registro.notasInternas);
    }
    if (reprocesar) {
      const metadatos = { requiereRevision: requiereRevision(registro.notasInternas) };
      if (campos.includes("requiereRevision")) {
        fila.requiereRevision = metadatos.requiereRevision;
      }
    }
    return fila;
  });
  return serializar(formato, campos, filas);
}
