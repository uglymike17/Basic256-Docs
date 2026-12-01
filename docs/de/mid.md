---
title: "Mid"
sidebar_label: "Mid"
---

## Mid (Funktion)

### Format

**mid**( [Zeichenketten_Ausdruck](./stringexpressions.md), [Start_Ausdruck](./integerexpressions.md), [Längen_Ausdruck](./integerexpressions.md))

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Gibt einen Teil des angegebenen [Zeichenketten_Ausdrucks](./stringexpressions.md) zurück, der beim *Startzeichen* beginnt und [Längen_Ausdruck](./integerexpressions.md) Zeichen lang ist oder bis zum Ende des [Zeichenketten_Ausdrucks](./stringexpressions.md) reicht.

### Beispiel

    print mid("Hello", 2, 3)
    print mid("Hello", 2, 999)

zeigt

    ell
    ello

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|            |                                  |
|------------|----------------------------------|
| 0.9.5b     | Neu in dieser Version            |
| 1.99.99.53 | Länge \< 0 hinzugefügt           |
| 1.99.99.53 | Startposition \< 0 hinzugefügt   |
