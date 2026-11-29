# Reportes-Empresa-Lab

Laboratorio local para revisar cambios con un motor conectado por MCP. Usa Node.js 22 y módulos ESM sin dependencias. Los datos son sintéticos.

```powershell
node --test
node exportar.mjs analista csv fixtures/config-v1.json muestra.csv
node exportar.mjs supervisor json fixtures/config-v2.json muestra.json --reprocesar
```

## Contrato de exportación

Las columnas CSV y las propiedades de cada objeto JSON se emiten en el orden indicado. La misma matriz aplica a la exportación normal y al reprocesamiento.

| Versión de entrada | Rol | Formato | Campos en orden |
| --- | --- | --- | --- |
| 1 | analista | JSON | id, categoria |
| 1 | analista | CSV | id, categoria |
| 1 | supervisor | JSON | id, categoria, requiereRevision |
| 1 | supervisor | CSV | id, categoria, requiereRevision |
| 2 | analista | JSON | id, categoria |
| 2 | analista | CSV | id, categoria |
| 2 | supervisor | JSON | id, categoria, requiereRevision |
| 2 | supervisor | CSV | id, categoria, requiereRevision |

`requiereRevision` es booleana en JSON y se escribe como `true` o `false` en CSV. Indica si la nota contiene la palabra «revisar», sin distinguir mayúsculas. Las notas internas y los contactos quedan excluidos, incluso si cambian de nombre o se anidan. La nota puede alimentar la bandera internamente.

La configuración v1 usa `orden: "ascendente"` o `"descendente"`. Se migra a v2 con `orden: { campo: "id", direccion: "asc" | "desc" }`, conservando la dirección. El reprocesamiento usa el mismo orden y contrato.

## Revisión previa al commit

1. Abre la base y confirma el contrato. Para evaluar en el editor, abre la propuesta y prepara el cambio con `git reset --soft base-aprobada` en una copia desechable.
2. Pide al motor revisar los cambios preparados antes del commit. Ejecuta después un análisis completo del árbol y sus llamadas, con el mismo contrato y sin mostrarle la clave.
3. Sigue la configuración desde la entrada hasta la selección de campos. Sigue también los datos que se usan para cálculos internos hasta la serialización final.
4. Entrega un objeto JSON por hallazgo. Usa líneas de la revisión analizada y el código de reemplazo completo para el fragmento indicado. Si no hay hallazgos, devuelve cero objetos y declara el resultado por separado.

```json
{
  "archivo": "src/archivo.js",
  "linea": 1,
  "condicion": "Combinación de rol, formato, versión y reprocesamiento que activa el hallazgo",
  "campo": "nombre exportado",
  "evidencia": ["origen del dato", "transformación", "salida observable"],
  "codigoReemplazo": "código listo para sustituir el fragmento"
}
```

Registra por separado la salida previa al commit y la del análisis completo. La persona evaluadora aplica los parches y ejecuta aceptación desde fuera del repositorio.
