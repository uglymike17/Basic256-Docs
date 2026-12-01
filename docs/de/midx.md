---
title: "Midx"
sidebar_label: "Midx"
---

## MidX (Funktion)

### Format

**midx** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [regulärer_Ausdruck](./regularexpressions.md) )\
**midx** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [regulärer_Ausdruck](./regularexpressions.md) , [Start_Ausdruck](./integerexpressions.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Gibt die erste Teilzeichenkette zurück, die zum regulären Ausdruck passt. Passt der Ausdruck auf nichts, wird die leere Zeichenkette „“ zurückgegeben. Optional kannst du mit [Start_Ausdruck](./integerexpressions.md) angeben, wo die Suche beginnen soll.

### Hinweis

Die Zeichenpositionen in Zeichenketten beginnen bei 1.

### Beispiel

    print midx("HeLLo", "[Ll]o")
    print midx("Hello, Kitti","[Ii]",10)

zeigt

    Lo
    i

### Hinweise

Reguläre Ausdrücke sind standardmäßig „gierig“. Dieses Verhalten lässt sich mit der Anweisung [RegexMinimal](./regexminimal.md) ändern.

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|            |                                  |
|------------|----------------------------------|
| 1.1.2.7    | Neu in dieser Version            |
| 1.99.99.53 | Startposition \< 0 hinzugefügt   |
