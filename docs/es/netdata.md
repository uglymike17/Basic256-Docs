---
title: "Netdata"
sidebar_label: "Netdata"
---

## NetData (Función)

### Formato

**netdata**\
**netdata** ( )\
**netdata** ( [número_de_socket_de_red](./integerexpressions.md) )

devuelve [expresión_booleana](./booleanexpressions.md)

### Descripción

Devuelve verdadero si hay datos esperando a leerse con la función [NetRead](./netread.md), y falso si no. Si no se indica [número_de_socket_de_red](./integerexpressions.md), se usa el socket número cero (0).

### Ejemplo

Consulta el ejemplo de uso en la página de [NetConnect](./netconnect.md).

### Véase también

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.31 | Nuevo en esta versión  |
