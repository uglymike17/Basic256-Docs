---
title: "Replace"
sidebar_label: "Replace"
---

## Replace (Funktion)

### Format

**replace** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , *alte_Zeichenkette* , *neue_Zeichenkette* )\
**replace** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , *alte_Zeichenkette* , *neue_Zeichenkette* , *ohne_Groß_Kleinschreibung*)

gibt *Zeichenkettenwert* zurück

### Beschreibung

Gibt eine neue Zeichenkette zurück, in der jedes Vorkommen von *alte_Zeichenkette* in der Zeichenkette *Heuhaufen* durch *neue_Zeichenkette* ersetzt ist. Mit dem optionalen booleschen Wert *ohne_Groß_Kleinschreibung* kannst du festlegen, dass bei der Suche Groß- und Kleinbuchstaben gleich behandelt werden.

### Beispiel

    a$ = "We all live in a yellow submarine, yellow submarine, yellow submarine."
    print Replace(a$,"yellow","blue")
    print Replace(a$, "we", "Beatles", true)

zeigt

    We all live in a blue submarine, blue submarine, blue submarine.
    Beatles all live in a yellow submarine, yellow submarine, yellow submarine.

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.55 | Neu in dieser Version |
