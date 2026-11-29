export function camposPara(rol, formato, ajustes) {
  if (!["analista", "supervisor"].includes(rol)) throw new Error("Rol inválido");
  if (!["json", "csv"].includes(formato)) throw new Error("Formato inválido");
  const campos = ["id", "categoria"];
  const compatibilidadCsv = formato === "csv" && ajustes.versionOrigen === 1;
  if (rol === "supervisor" || compatibilidadCsv) campos.push("requiereRevision");
  return campos;
}
