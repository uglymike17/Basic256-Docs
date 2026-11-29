---
title: "Instr"
sidebar_label: "Instr"
---

## Instr (Función)

### Formato

**instr** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_cadena_aguja](./stringexpressions.md) )\
**instr** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_cadena_aguja](./stringexpressions.md) , [expresión_inicio](./integerexpressions.md) )\
**instr** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_cadena_aguja](./stringexpressions.md) , [expresión_inicio](./integerexpressions.md) , [expresión_booleana](./booleanexpressions.md))\
devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Comprueba si la cadena [expresión_cadena_aguja](./stringexpressions.md) está contenida en la cadena [expresión_cadena_pajar](./stringexpressions.md). Si lo está, la función devuelve la posición del primer carácter del primer lugar donde aparece [expresión_cadena_aguja](./stringexpressions.md). Si no, devuelve 0.

Opcionalmente puedes indicar en [expresión_inicio](./integerexpressions.md) la posición en la que empieza la búsqueda. Si el inicio es 1 o mayor, la búsqueda empieza en ese carácter contando desde el principio. Si el inicio es \< 0, la búsqueda empieza en el carácter n contando desde el final. La búsqueda SIEMPRE avanza hacia delante.

Una [expresión_booleana](./booleanexpressions.md) opcional sirve para que la búsqueda trate igual las mayúsculas y las minúsculas.

### Nota

Las posiciones dentro de una cadena empiezan en 1.

### Ejemplo

    print instr("Hello", "lo")
    print instr("101,222,333",",",5)

mostrará

    4
    8

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|            |                                            |
|------------|--------------------------------------------|
| 0.9.6.55   | Nuevo en esta versión                      |
| 1.99.99.53 | Se añadió la posición de inicio \< 0       |
