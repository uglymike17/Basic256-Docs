---
title: "LastError"
sidebar_label: "LastError"
---

## LastError (Función)

### Formato

**lasterror**\
**lasterror** ( )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve el número del último error o aviso de ejecución que se capturó con [Try / Catch / EndTry](./try.md) u [OnError](./onerror.md). Conserva ese valor hasta el siguiente error, también después de que haya terminado el catch o la rutina de captura. Antes de cualquier error devuelve 0.

Los avisos tienen números de 65536 en adelante. Los números aparecen en la página [Códigos de error](./errorcodes.md), y la mayoría tienen una constante, así que un programa puede comprobar por ejemplo `lasterror = error_divzero`.

### Ejemplo

    print lasterror
    try
       print 1 / 0
    catch
       print "caught"
    end try
    print lasterror + " on line " + lasterrorline + ": " + lasterrormessage

mostrará

    0
    caught
    50 on line 3: Division by zero

Hay más ejemplos de uso en las páginas de [OnError](./onerror.md) y [ThrowError](./throwerror.md).

### Véase también

[Códigos de error](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.6z | Nuevo en esta versión  |
