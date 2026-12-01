---
title: "Right"
sidebar_label: "Right"
---

## Right (Funktion)

### Format

**right**( [Zeichenketten_Ausdruck](./stringexpressions.md), [Längen_Ausdruck](./integerexpressions.md))

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Ist die Länge größer oder gleich null, gibt die Funktion einen Teil des angegebenen [Zeichenketten_Ausdrucks](./stringexpressions.md) zurück, der beim ersten Zeichen rechts beginnt und [Längen_Ausdruck](./integerexpressions.md) Zeichen lang ist. Ist die Länge kleiner als null, werden [Längen_Ausdruck](./integerexpressions.md) Zeichen rechts von der Zeichenkette entfernt.

### Beispiel

    print right("Hello", 2)
    print right("Hello", -2)

zeigt

    lo
    Hel

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|            |                              |
|------------|------------------------------|
| 0.9.5b     | Neu in dieser Version        |
| 1.99.99.53 | Länge \< 0 hinzugefügt       |
