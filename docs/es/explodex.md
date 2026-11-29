---
title: "Explodex"
sidebar_label: "Explodex"
---

## Explodex (Función)

### Formato

variable = **explodex** ( [expresión_cadena](./stringexpressions.md) , [expresión_regular](./regularexpressions.md) )

devuelve una [lista](./lists.md) de cadenas que debe asignarse a una [variable](./variables.md) o usarse en cualquier lugar donde pueda usarse una lista.

### Descripción

Divide la [expresión_cadena](./stringexpressions.md) en subcadenas allí donde aparece la [expresión_regular](./regularexpressions.md). Las subcadenas se guardan en el array definido en la instrucción de asignación. El array se redimensiona al tamaño exacto necesario para guardar todas las subcadenas. A diferencia de EXPLODE, EXPLODEX permite pasar por alto variaciones concretas (mayúsculas y minúsculas, ortografía, etc.); consulta el ejemplo de abajo, ”\[Aa\]\[Nn\]\[Dd\]”.

Si la expresión regular incluye grupos de captura, con paréntesis, el array devuelto contiene en el índice 0 toda la cadena que coincide con la expresión regular, y cada uno de los grupos capturados en los elementos siguientes.

### Ejemplo

    # dividir con la expresión regular //[,]* //
    a$ = "We all live in a yellow submarine, yellow submarine, yellow, submarine."
    w$ = explodex(a$,"[,]* ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # dividir con la expresión regular //[Aa][Nn][Dd]//
    a$="1 and 2 AND 3 and 5 aND 99 AND 8.88 aNd 6.45"
    n = explodex(a$,"[Aa][Nn][Dd]")
    for t = 0 to n[?]-1
       print "n["+t+"]=" + n[t]
    next t

mostrará

    We all live in a yellow submarine.
    w$[0]=We
    w$[1]=all
    w$[2]=live
    w$[3]=in
    w$[4]=a
    w$[5]=yellow
    w$[6]=submarine
    w$[7]=yellow
    w$[8]=submarine
    w$[9]=yellow
    w$[10]=submarine.
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=5
    n[4]=99
    n[5]=8.88
    n[6]=6.45

### Notas

Por defecto, las expresiones regulares son “codiciosas” (greedy). Este comportamiento puede cambiarse con la instrucción [RegexMinimal](./regexminimal.md).

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|            |                                                                        |
|------------|------------------------------------------------------------------------|
| 0.9.6.56   | Nuevo en esta versión                                                  |
| 1.99.99.9  | Se añadieron los grupos de captura                                     |
| 1.99.99.55 | explode puede usarse ya en cualquier lugar donde pueda usarse una lista |
