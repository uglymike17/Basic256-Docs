---
title: "OffError"
sidebar_label: "OffError"
---

## OffError (Instrucción)

### Formato

**offerror**

### Descripción

Quita la última captura de errores definida con la instrucción [OnError](./onerror.md). Las capturas de errores se guardan en una pila: si todavía hay definida una captura anterior, vuelve a ser la activa. Si se han quitado todas, el tratamiento de errores vuelve al comportamiento por defecto y un error detiene el programa.

### Ejemplo

Consulta los ejemplos de uso en las páginas de [OnError](./onerror.md) y [ThrowError](./throwerror.md).

### Véase también

[Códigos de error](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.6z | Nuevo en esta versión  |
