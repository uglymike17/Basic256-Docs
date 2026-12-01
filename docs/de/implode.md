---
title: "Implode"
sidebar_label: "Implode"
---

## Implode (Funktion)

### Format

**implode** ( [Variable\[](./arrays.md)\] )\
**implode** ( [Variable\[](./arrays.md)\] , [Trennzeichen_Ausdruck](./stringexpressions.md) )\
**implode** ( [Variable\[](./arrays.md)\] , [Zeilentrenner_Ausdruck](./stringexpressions.md), [Spaltentrenner_Ausdruck](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [Trennzeichen_Ausdruck](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [Zeilentrenner_Ausdruck](./stringexpressions.md), [Spaltentrenner_Ausdruck](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [Trennzeichen_Ausdruck](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [Zeilentrenner_Ausdruck](./stringexpressions.md), [Spaltentrenner_Ausdruck](./stringexpressions.md) )\
gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Hängt die Elemente eines Arrays zu einer Zeichenkette zusammen, wahlweise mit dem [Trennzeichen_Ausdruck](./stringexpressions.md) zwischen den Elementen. Das ist das Gegenstück zur Funktion [Explode](./explode.md).

### Beispiel

    dim a$(1)
    dim b(1)
    a$ = Explode("How now brown cow"," ")
    print implode(a$[],"-")
    print implode(a$[])
    b = Explode("1,2,3.33,4.44,5.55",",")
    print implode(b[],", ")
    print implode(b[])

zeigt

    How-now-brown-cow
    Hownowbrowncow
    1, 2, 3.33, 4.44, 5.55
    123.334.445.55

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|            |                                                         |
|------------|---------------------------------------------------------|
| 0.9.6.57   | Neu in dieser Version                                   |
| 1.99.99.55 | Trennzeichen je Dimension und Listen hinzugefügt        |
| 1.99.99.72 | Erforderliches \[\] bei der Übergabe einer Array-Variable hinzugefügt |
