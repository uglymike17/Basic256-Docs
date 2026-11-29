---
title: "Instrx"
sidebar_label: "Instrx"
---

## Instrx (Función)

### Formato

**instrx** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_regular](./regularexpressions.md) )\
**instrx** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_regular](./regularexpressions.md) , [expresión_inicio](./integerexpressions.md) )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Comprueba si el texto que representa la [expresión_regular](./regularexpressions.md) está contenido en la cadena [expresión_cadena_pajar](./stringexpressions.md). Si lo está, la función devuelve la posición del primer carácter del primer lugar donde aparece. Si no, devuelve 0.

Opcionalmente puedes indicar en [expresión_inicio](./integerexpressions.md) la posición en la que empieza la búsqueda. Si el inicio es 1 o mayor, la búsqueda empieza en ese carácter contando desde el principio. Si el inicio es \< 0, la búsqueda empieza en el carácter n contando desde el final. La búsqueda SIEMPRE avanza hacia delante.

### Nota

Las posiciones dentro de una cadena empiezan en 1.

### Ejemplo

    print instrx("HeLLo", "[Ll]o")
    print instrx("Hello, Kitti","[Ii]",10)

mostrará

    4
    12

### Notas

**instrx** sirve para comprobar si una cadena coincide con una expresión regular. En el ejemplo siguiente, la función isnumber devuelve verdadero si la cadena recibida tiene el formato de un número de coma flotante, y falso si no.

    function isnumber(s$)
       # devuelve verdadero si es un número, falso si no
       return instrx(s$,"^-?\d+\.?\d*$") <> 0
    end function

Por defecto, las expresiones regulares son “codiciosas” (greedy). Este comportamiento puede cambiarse con la instrucción [RegexMinimal](./regexminimal.md).

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|            |                                            |
|------------|--------------------------------------------|
| 0.9.6.56   | Nuevo en esta versión                      |
| 1.99.99.53 | Se añadió la posición de inicio \< 0       |
