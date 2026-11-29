---
title: "Freenet"
sidebar_label: "Freenet"
---

## FreeNet (Función)

### Formato

**freenet**\
**freenet** ( )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

BASIC256 permite tener varias conexiones de red abiertas a la vez. La función **freenet** devuelve un [número_de_socket_de_red](./integerexpressions.md) libre que puedes usar en la siguiente instrucción [NetConnect](./netconnect.md). Cuando se cierra una conexión, **freenet** devuelve ese [número_de_socket_de_red](./integerexpressions.md) a la lista de números de conexión disponibles y puede volver a darlo.

### Véase también

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Historial

0.9.9.17 - Nuevo\
