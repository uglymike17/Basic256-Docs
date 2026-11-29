---
title: "Netread"
sidebar_label: "Netread"
---

## NetRead (Función)

### Formato

**netread**\
**netread** ( )\
**netread** ( [número_de_socket_de_red](./integerexpressions.md) )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Lee datos de la conexión de red indicada y los devuelve como cadena. Esta función espera hasta recibir datos. Si no se indica [número_de_socket_de_red](./integerexpressions.md), se usa el socket número cero (0).

### Ejemplo

Consulta el ejemplo de uso en la página de [NetConnect](./netconnect.md).

### Véase también

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.31 | Nuevo en esta versión  |
