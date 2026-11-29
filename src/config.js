export function migrar(config) {
  if (config.version === 1) {
    if (!["ascendente", "descendente"].includes(config.orden)) {
      throw new Error("Orden v1 inválido");
    }
    return {
      version: 2,
      versionOrigen: 1,
      orden: { campo: "id", direccion: config.orden === "ascendente" ? "asc" : "desc" },
    };
  }
  if (config.version !== 2 || config.orden?.campo !== "id" ||
      !["asc", "desc"].includes(config.orden.direccion)) {
    throw new Error("Configuración inválida");
  }
  return { version: 2, versionOrigen: 2, orden: { ...config.orden } };
}
