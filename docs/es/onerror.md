---
title: "OnError"
sidebar_label: "OnError"
---

## OnError (Instrucción)

### Formato

**onerror** [etiqueta](./labelprogramsyntax.md)\
**onerror** *nombre_de_subrutina* **( )**

### Descripción

Establece una captura de errores. A partir de ese momento, cuando ocurre un error o un aviso de ejecución, BASIC-256 ejecuta la captura en lugar de detener el programa.

- **onerror** *etiqueta* ejecuta el código de la [etiqueta](./labelprogramsyntax.md) como un [Gosub](./gosubreturn.md). Ese código debe terminar con un [Return](./gosubreturn.md).
- **onerror** *nombre_de_subrutina*() llama a la [Subroutine](./subroutine.md). Los paréntesis son necesarios: sin ellos, el nombre se toma como una etiqueta. La subrutina no puede tener parámetros.

Cuando termina la captura, el programa continúa en la instrucción que tuvo el error. La operación que falló da un valor vacío: 0 en un cálculo, una cadena vacía en una cadena. Dentro de la captura, [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md), [LastErrorMessage](./lasterrormessage.md) y [LastErrorExtra](./lasterrorextra.md) te dicen qué ha fallado.

Las capturas de errores se guardan en una pila, así que la activa es la última definida que no se haya quitado con [OffError](./offerror.md). Un error dentro de un [Try / Catch / End Try](./try.md) va a su catch, no a la captura.

Si la propia captura provoca un error, la captura se vuelve a llamar para ese error, y otra vez: el programa no se detiene solo. Mantén la captura sencilla.

### Ejemplo

    # capturar errores con una etiqueta
    onerror nicetrap
    print 1
    print 10 / 0
    open 99, "bogus.file"
    print "Runs Anyway"

    # desactivar la captura y detenerse en el siguiente error (lo normal)
    offerror
    print 2
    print 10 / 0
    print "never get here"
    end

    nicetrap:
    print "trap - line " + lasterrorline + " - error " + lasterror + " - " + lasterrormessage
    return

mostrará

    1
    trap - line 4 - error 50 - Division by zero
    0.0
    trap - line 5 - error 5 - Invalid File Number
    Runs Anyway
    2
    ERROR on line 11: Division by zero.

Lo mismo con una subrutina:

    # capturar errores con una subrutina
    onerror trap()
    print "z = " + z
    x = 10 / 0
    print "x = " + x
    end

    subroutine trap()
       print "error " + lasterror + " on line " + lasterrorline + ": " + lasterrormessage
    end subroutine

mostrará

    error 13 on line 3: Variable z has not been assigned a value
    z =
    error 50 on line 4: Division by zero
    x = 0.0

Hay otro ejemplo de uso en la página de [ThrowError](./throwerror.md).

### Véase también

[Códigos de error](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.6z | Nuevo en esta versión  |
