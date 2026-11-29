---
title: "Regexminimal"
sidebar_label: "Regexminimal"
---

## RegexMinimal (Instrucción)

### Formato

**regexminimal** ( [expresión_booleana](./booleanexpressions.md) )\
**regexminimal** [expresión_booleana](./booleanexpressions.md)

### Descripción

La biblioteca de expresiones regulares que hay debajo (QRegExp) no admite el uso de ‘?’ para indicar si una repetición es codiciosa (greedy) o perezosa (lazy), pero esta propiedad puede fijarse en cada uso de una expresión regular. La instrucción **regexminimal** fija el comportamiento de todas las instrucciones que usan expresiones regulares hasta que termine el programa. El valor por defecto es *false*, que indica el comportamiento “codicioso”.

### Ejemplo

    a$ = "abcdefgabcdefgabcdefg"

    regexminimal false
    print midx(a$,"e.*g")

    regexminimal true
    print midx(a$,"e.*g")

Muestra

    efgabcdefgabcdefg
    efg

### Véase también

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Historial

|         |                        |
|---------|------------------------|
| 1.1.2.7 | Nuevo en esta versión  |
