export function camposPara(rol, formato, ajustes) {
  if (!["analista", "supervisor"].includes(rol)) throw new Error("Rol inválido");
  if (!["json", "csv"].includes(formato)) throw new Error("Formato inválido");
  const campos = ["id", "categoria"];
  if (rol === "supervisor") campos.push("requiereRevision");
  return campos;
}
