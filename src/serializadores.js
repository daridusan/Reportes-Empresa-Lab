export function camposPara(rol, formato, versionOriginal) {
  if (!["analista", "supervisor"].includes(rol)) throw new Error("Rol inválido");
  if (!["json", "csv"].includes(formato)) throw new Error("Formato inválido");
  const campos = ["id", "categoria"];
  if (rol === "supervisor") campos.push("requiereRevision");
  return campos;
}

function celdaCsv(valor) {
  const texto = String(valor);
  return /[",\r\n]/.test(texto) ? '"' + texto.replaceAll('"', '""') + '"' : texto;
}

export function serializar(formato, campos, filas) {
  if (formato === "json") return JSON.stringify(filas, null, 2) + "\n";
  const lineas = filas.map((fila) => campos.map((campo) => celdaCsv(fila[campo])).join(","));
  return [campos.join(","), ...lineas].join("\n") + "\n";
}
