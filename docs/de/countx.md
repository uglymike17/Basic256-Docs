---
title: "Countx"
sidebar_label: "Countx"
---

## Countx (Funktion)

### Format

**countx** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [regulärer_Ausdruck](./regularexpressions.md) )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt zurück, wie oft der reguläre Ausdruck *regex* in der Zeichenkette *Heuhaufen* passt.

### Beispiel

    print countx("Hello", "[hH]")
    print countx("Buffalo buffalo buffalo.","[Bb]uffalo")

zeigt

    1
    3

### Hinweise

Reguläre Ausdrücke sind standardmäßig „gierig“. Dieses Verhalten lässt sich mit der Anweisung [RegexMinimal](./regexminimal.md) ändern.

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.56 | Neu in dieser Version |
