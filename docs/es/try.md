---
title: "Try / Catch / EndTry"
sidebar_label: "Try / Catch / EndTry"
---

## Try / Catch / EndTry (Instrucción)

### Formato

**try**\
(tab)[instrucción(es)](./programsyntax.md)\
**catch**\
(tab)[instrucción(es)](./programsyntax.md)\
**end try**

### Descripción

Ejecuta las [instrucciones](./programsyntax.md) que hay dentro del try. Si ocurre un error o un aviso de ejecución, se salta el resto de la parte try y el programa salta al código del catch. Si no falla nada, se salta la parte catch. En los dos casos, el programa continúa después de **end try**, que también puede escribirse **endtry**.

- También se capturan los errores que ocurren dentro de una [Subroutine](./subroutine.md) o una [Function](./function.md) llamada desde el try.
- Un try puede ir dentro de otro try. Un error en la parte catch del interior va al catch exterior.
- Un try tiene preferencia sobre una captura [OnError](./onerror.md): un error dentro de un try va a su catch.

En el catch, [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md) y [LastErrorMessage](./lasterrormessage.md) te dicen qué error fue.

### Ejemplo

    for t = -1 to 1
       try
          print "9/"+t + "= " + (9/t)
       catch
          print "division by zero"
       end try
    next t

mostrará

    9/-1= -9.0
    division by zero
    9/1= 9.0

### Véase también

[Códigos de error](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Historial

|         |                        |
|---------|------------------------|
| 1.0.0.2 | Nuevo en esta versión  |
