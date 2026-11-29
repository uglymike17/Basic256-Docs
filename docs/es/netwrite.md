---
title: "Netwrite"
sidebar_label: "Netwrite"
---

## NetWrite (Instrucción)

### Formato

**netwrite** [expresión_cadena](./stringexpressions.md)\
**netwrite** ( [expresión_cadena](./stringexpressions.md) )\
**netwrite** [número_de_socket_de_red](./integerexpressions.md), [expresión_cadena](./stringexpressions.md)\
**netwrite** ( [número_de_socket_de_red](./integerexpressions.md), [expresión_cadena](./stringexpressions.md) )

### Descripción

Envía una cadena a la conexión de red abierta indicada. Si no se indica [número_de_socket_de_red](./integerexpressions.md), se usa el socket número cero (0).

### Ejemplo

Consulta el ejemplo de uso en la página de [NetConnect](./netconnect.md).

### Véase también

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.31 | Nuevo en esta versión  |
