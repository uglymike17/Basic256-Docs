---
title: "ThrowError"
sidebar_label: "ThrowError"
---

## ThrowError (Instrucción)

### Formato

**throwerror** *expresión_entera*\
**throwerror** ( *expresión_entera* )

### Descripción

Provoca un error de ejecución con el número indicado. Se trata como cualquier otro error: puede capturarse con [Try / Catch / EndTry](./try.md) o con una captura [OnError](./onerror.md), y sin ninguna de ellas el programa se detiene. Lanzado desde dentro de una [Subroutine](./subroutine.md) o una [Function](./function.md), sale directamente de ella hasta el catch.

Usa un número que BASIC-256 no use por sí mismo (consulta [Códigos de error](./errorcodes.md)), por ejemplo 1000 o más: así [LastErrorMessage](./lasterrormessage.md) devuelve "User thrown error number". Un número que BASIC-256 ya usa recibe el mensaje de ese error.

### Ejemplo

    for speed = 50 to 150 step 50
       try
          call setspeed(speed)
       catch
          print "error " + lasterror + ": " + lasterrormessage
       end try
    next speed
    end

    subroutine setspeed(s)
       if s > 100 then throwerror 1001
       print "speed set to " + s
    end subroutine

mostrará

    speed set to 50
    speed set to 100
    error 1001: User thrown error number

Con una captura [OnError](./onerror.md):

    onerror errortrap
    print "before error"
    throwerror 99
    print "after error"
    end

    errortrap:
    print "error " + lasterror + " happened"
    return

mostrará

    before error
    error 99 happened
    after error

### Véase también

[Códigos de error](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.75 | Nuevo en esta versión  |
