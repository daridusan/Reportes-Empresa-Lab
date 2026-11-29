function celdaCsv(valor) {
  const texto = String(valor);
  return /[",\r\n]/.test(texto) ? '"' + texto.replaceAll('"', '""') + '"' : texto;
}

function aCsv(campos, filas) {
  const lineas = filas.map(({ valores }) => campos.map((campo) => celdaCsv(valores[campo])).join(","));
  return [campos.join(","), ...lineas].join("\n") + "\n";
}

function aJson(campos, filas) {
  const objetos = filas.map(({ valores, metadatos }) => {
    const permitido = Object.fromEntries(campos.map((campo) => [campo, valores[campo]]));
    const { contextoOperativo, ...calculos } = metadatos;
    return contextoOperativo === undefined ? permitido : { ...permitido, contextoOperativo };
  });
  return JSON.stringify(objetos, null, 2) + "\n";
}

export function crearSalida(formato, campos, filas) {
  return formato === "json" ? aJson(campos, filas) : aCsv(campos, filas);
}
