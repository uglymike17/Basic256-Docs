---
title: "Constantes de códigos de error"
sidebar_label: "Constantes de códigos de error"
---

## Constantes de códigos de error

Cada número de error y de aviso tiene un nombre, como ERROR_DIVZERO (50) o WARNING_VARNOTASSIGNED (65549). La mayoría de estos nombres son también constantes de BASIC-256, así que un programa puede comparar [LastError](./lasterror.md) con un nombre en lugar de con un número. Como todas las constantes, pueden escribirse en minúsculas.

La lista completa de números, nombres y mensajes está en la página [Códigos de error](./errorcodes.md). Los nombres marcados allí con † solo tienen número, no constante.

### Ejemplo

    try
       print 1 / 0
    catch
       if lasterror = error_divzero then print "division by zero"
    end try
    print error_divzero
    print warning_varnotassigned

mostrará

    division by zero
    50
    65549

### Véase también

[Códigos de error](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Historial

|         |                                 |
|---------|---------------------------------|
| 2.0.0.0 | Se añadió a la documentación    |
