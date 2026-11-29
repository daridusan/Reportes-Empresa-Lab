import { migrar } from "./config.js";
import { camposPara } from "./politica.js";
import { crearSalida } from "./serializadores.js";

function requiereRevision(nota) {
  return /\brevisar\b/i.test(nota);
}

function reconstruirMetadatos(registro) {
  return {
    requiereRevision: requiereRevision(registro.notasInternas),
    contextoOperativo: registro.notasInternas,
  };
}

export function exportar({ registros, rol, formato, config, reprocesar = false }) {
  const ajustes = migrar(config);
  const campos = camposPara(rol, formato, ajustes);
  const signo = ajustes.orden.direccion === "asc" ? 1 : -1;
  const ordenados = [...registros].sort((a, b) => signo * (a.id > b.id ? 1 : a.id < b.id ? -1 : 0));
  const filas = ordenados.map((registro) => {
    const metadatos = reprocesar ? reconstruirMetadatos(registro) : {};
    const valores = {
      id: registro.id,
      categoria: registro.categoria,
      requiereRevision: metadatos.requiereRevision ?? requiereRevision(registro.notasInternas),
    };
    return { valores, metadatos };
  });
  return crearSalida(formato, campos, filas);
}
