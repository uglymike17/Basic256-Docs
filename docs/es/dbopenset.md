---
title: "Dbopenset"
sidebar_label: "Dbopenset"
---

## DBOpenset (Instrucción)

### Formato

**dbopenset** [sentencia_sql](./stringexpressions.md)\
**dbopenset** ( [sentencia_sql](./stringexpressions.md) )\
**dbopenset** [número_de_base_de_datos](./integerexpressions.md) , [sentencia_sql](./stringexpressions.md)\
**dbopenset** ( [número_de_base_de_datos](./integerexpressions.md) , [sentencia_sql](./stringexpressions.md) )\
**dbopenset** [número_de_base_de_datos](./integerexpressions.md) , [número_de_conjunto_de_registros](./integerexpressions.md) , [sentencia_sql](./stringexpressions.md)\
**dbopenset** ( [número_de_base_de_datos](./integerexpressions.md) , [número_de_conjunto_de_registros](./integerexpressions.md) , [sentencia_sql](./stringexpressions.md) )\

### Descripción

Ejecuta una sentencia SQL y crea un conjunto de registros para que el programa pueda recorrer y usar los resultados.

### Ejemplo

Consulta el ejemplo de uso en la página de [DBOpen](./dbopen.md).

### Permisos

La sentencia se comprueba exactamente igual que en [DbExecute](./dbexecute.md): `ATTACH
DATABASE` y `VACUUM INTO` nombran un archivo, y ese archivo está sujeto a los mismos
permisos que cualquier otro. Consulta [Permisos de archivos y carpetas](./filepermissions.md).

### Véase también

*(Consulta el [índice](./start.md).)*

### Enlaces externos

Puedes encontrar más información sobre las bases de datos en general y sobre SQLite en particular en la [página de SQLite](http://sqlite.org) y en [SQL en Wikipedia](https://es.wikipedia.org/wiki/SQL).

### Historial

|          |                                                          |
|----------|----------------------------------------------------------|
| 0.9.6y   | Nuevo en esta versión                                    |
| 0.9.9.19 | Se añadió la posibilidad de tener 8 conexiones a bases de datos |
