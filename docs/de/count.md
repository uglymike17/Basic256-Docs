---
title: "Count"
sidebar_label: "Count"
---

## Count (Funktion)

### Format

**count** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [Nadel_Zeichenketten_Ausdruck](./stringexpressions.md) )\
**count** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [Nadel_Zeichenketten_Ausdruck](./stringexpressions.md) , [boolescher_Ausdruck](./booleanexpressions.md))

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt zurück, wie oft die Zeichenkette *Nadel* in der Zeichenkette *Heuhaufen* vorkommt. Optional kannst du einen dritten Wert angeben: einen booleschen Wert, mit dem bei der Suche Groß- und Kleinbuchstaben gleich behandelt werden.

### Beispiel

    print count("Hello", "lo")
    print count("Buffalo buffalo buffalo.","BUFFALO",true)

zeigt

    1
    3

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.55 | Neu in dieser Version |
