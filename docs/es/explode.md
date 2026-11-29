---
title: "Explode"
sidebar_label: "Explode"
---

## Explode (Función)

### Formato

variable = **explode** ( [expresión_cadena](./stringexpressions.md) , [expresión_delimitador](./stringexpressions.md) )\
variable = **explode** ( [expresión_cadena](./stringexpressions.md) , [expresión_delimitador](./stringexpressions.md) , [expresión_booleana](./booleanexpressions.md) )\
devuelve una [lista](./lists.md) de cadenas. Normalmente esta función se usa para crear un array.

### Descripción

Divide la [expresión_cadena](./stringexpressions.md) en subcadenas allí donde aparece la [expresión_delimitador](./stringexpressions.md).

También puedes indicar un valor booleano opcional para que la búsqueda trate igual las mayúsculas y las minúsculas.

### Ejemplo

    # dividir por los espacios
    a$ = "We all live in a yellow submarine."
    print a$
    w$ = explode(a$," ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # dividir por A o a
    a$ = "klj;lkjalkjAlkj;"
    print a$
    w$ = explode(a$,"A",true)
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # dividir números por las comas
    a$="1,2,3,77,foo,9.987,6.45"
    print a$
    n = explode(a$,",")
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
    w$[6]=submarine.
    klj;lkjalkjAlkj;
    w$[0]=klj;lkj
    w$[1]=lkj
    w$[2]=lkj;
    1,2,3,77,foo,9.987,6.45
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=77
    n[4]=foo
    n[5]=9.987
    n[6]=6.45

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|            |                                                                        |
|------------|------------------------------------------------------------------------|
| 0.9.6.55   | Nuevo en esta versión                                                  |
| 1.99.99.55 | explode puede usarse ya en cualquier lugar donde pueda usarse una lista |
