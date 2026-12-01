---
title: "Instrx"
sidebar_label: "Instrx"
---

## Instrx (Funktion)

### Format

**instrx** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [regulärer_Ausdruck](./regularexpressions.md) )\
**instrx** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [regulärer_Ausdruck](./regularexpressions.md) , [Start_Ausdruck](./integerexpressions.md) )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Prüft, ob Text, der zum regulären Ausdruck [regulärer_Ausdruck](./regularexpressions.md) passt, in der Zeichenkette [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) enthalten ist. Wenn ja, gibt die Funktion die Position des ersten Zeichens der ersten Fundstelle zurück. Sonst gibt sie 0 zurück.

Optional kannst du mit [Start_Ausdruck](./integerexpressions.md) angeben, wo die Suche beginnen soll. Ist der Start 1 oder größer, beginnt die Suche beim angegebenen Zeichen vom Anfang her. Ist der Start \< 0, beginnt die Suche beim n-ten Zeichen vom Ende her. Gesucht wird IMMER vorwärts.

### Hinweis

Die Zeichenpositionen in Zeichenketten beginnen bei 1.

### Beispiel

    print instrx("HeLLo", "[Ll]o")
    print instrx("Hello, Kitti","[Ii]",10)

zeigt

    4
    12

### Hinweise

Mit **instrx** lässt sich prüfen, ob eine Zeichenkette zu einem regulären Ausdruck passt. Im folgenden Beispiel gibt die Funktion isnumber wahr zurück, wenn die übergebene Zeichenkette die Form einer Gleitkommazahl hat, und sonst falsch.

    function isnumber(s$)
       # wahr zurückgeben, wenn es eine Zahl ist - sonst falsch
       return instrx(s$,"^-?\d+\.?\d*$") <> 0
    end function

Reguläre Ausdrücke sind standardmäßig „gierig“. Dieses Verhalten lässt sich mit der Anweisung [RegexMinimal](./regexminimal.md) ändern.

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|            |                                  |
|------------|----------------------------------|
| 0.9.6.56   | Neu in dieser Version            |
| 1.99.99.53 | Startposition \< 0 hinzugefügt   |
