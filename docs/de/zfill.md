---
title: "Zfill"
sidebar_label: "Zfill"
---

## zfill (Funktion)

### Format

**zfill** ( [Zeichenketten_Ausdruck](./stringexpressions.md), [Längen_Ausdruck](./integerexpressions.md))

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Gibt eine rechtsbündige Zeichenkette mit mindestens [Längen_Ausdruck](./integerexpressions.md) Zeichen zurück, links mit Nullen aufgefüllt. Eine Zahl wird zuerst in eine Zeichenkette umgewandelt, und eine Zeichenkette, die schon lang genug ist, wird unverändert zurückgegeben. Ein Minuszeichen wird wie jedes andere Zeichen behandelt, zfill(-5, 4) ist also "00-5". Es entspricht **rjust** ( [Zeichenketten_Ausdruck](./stringexpressions.md), [Längen_Ausdruck](./integerexpressions.md), “0”).

### Beispiel

    print zfill(7, 3)
    print zfill("42", 5)
    print zfill(12345, 3)

zeigt

    007
    00042
    12345

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|       |                |
|-------|----------------|
| 2.0.0 | Neu in dieser Version |
