---
title: "Netlisten"
sidebar_label: "Netlisten"
---

## NetListen (Instrucción)

### Formato

**netlisten** *número_de_puerto*\
**netlisten** ( *número_de_puerto*)\
**netlisten** [número_de_socket_de_red](./integerexpressions.md), *número_de_puerto*\
**netlisten** ( [número_de_socket_de_red](./integerexpressions.md), *número_de_puerto*)

### Descripción

Abre una conexión de red (servidor) en un puerto concreto y espera a que otro programa se conecte. Si no se indica [número_de_socket_de_red](./integerexpressions.md), se usa el socket número cero (0).

### Ejemplo

Consulta el ejemplo de uso en la página de [NetConnect](./netconnect.md).

### Permisos

Netlisten solo acepta conexiones de programas que se ejecutan en el mismo ordenador.
Es lo que necesitan dos programas que se escriben y se prueban juntos, y evita que un
programa abra una puerta de entrada al equipo desde fuera.

Para aceptar conexiones de otros equipos —por ejemplo, dos ordenadores de un aula que
se comunican entre sí—, marca *NETLISTEN acepta conexiones de otros equipos* en la
pestaña Avanzado de las Preferencias.

### Véase también

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.31 | Nuevo en esta versión  |
