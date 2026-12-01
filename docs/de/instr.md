---
title: "Instr"
sidebar_label: "Instr"
---

## Instr (Funktion)

### Format

**instr** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [Nadel_Zeichenketten_Ausdruck](./stringexpressions.md) )\
**instr** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [Nadel_Zeichenketten_Ausdruck](./stringexpressions.md) , [Start_Ausdruck](./integerexpressions.md) )\
**instr** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [Nadel_Zeichenketten_Ausdruck](./stringexpressions.md) , [Start_Ausdruck](./integerexpressions.md) , [boolescher_Ausdruck](./booleanexpressions.md))\
gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Prüft, ob die Zeichenkette [Nadel_Zeichenketten_Ausdruck](./stringexpressions.md) in der Zeichenkette [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) enthalten ist. Wenn ja, gibt die Funktion die Position des ersten Zeichens der ersten Stelle zurück, an der [Nadel_Zeichenketten_Ausdruck](./stringexpressions.md) vorkommt. Sonst gibt sie 0 zurück.

Optional kannst du mit [Start_Ausdruck](./integerexpressions.md) angeben, wo die Suche beginnen soll. Ist der Start 1 oder größer, beginnt die Suche beim angegebenen Zeichen vom Anfang her. Ist der Start \< 0, beginnt die Suche beim n-ten Zeichen vom Ende her. Gesucht wird IMMER vorwärts.

Mit einem optionalen [booleschen Ausdruck](./booleanexpressions.md) kannst du festlegen, dass bei der Suche Groß- und Kleinbuchstaben gleich behandelt werden.

### Hinweis

Die Zeichenpositionen in Zeichenketten beginnen bei 1.

### Beispiel

    print instr("Hello", "lo")
    print instr("101,222,333",",",5)

zeigt

    4
    8

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|            |                                  |
|------------|----------------------------------|
| 0.9.6.55   | Neu in dieser Version            |
| 1.99.99.53 | Startposition \< 0 hinzugefügt   |
