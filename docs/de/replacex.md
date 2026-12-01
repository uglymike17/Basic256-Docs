---
title: "Replacex"
sidebar_label: "Replacex"
---

## Replacex (Funktion)

### Format

**replacex** ( [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) , [regulärer_Ausdruck](./regularexpressions.md) , [Zeichenketten_Ausdruck](./stringexpressions.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Gibt eine neue Zeichenkette zurück, in der jedes Vorkommen einer Teilzeichenkette, die zum regulären Ausdruck [regulärer_Ausdruck](./regularexpressions.md) passt, in der Zeichenkette [Heuhaufen_Zeichenketten_Ausdruck](./stringexpressions.md) durch [Zeichenketten_Ausdruck](./stringexpressions.md) ersetzt ist.

### Beispiel

    a$ = "Ouvi bossa e saí da fossa"
    print Replacex(a$,"bossa","sopa")
    print Replacex(a$, "[bf]ossa", "sopa")

zeigt

    Ouvi sopa e saí da fossa
    Ouvi sopa e saí da sopa

### Hinweise

Reguläre Ausdrücke sind standardmäßig „gierig“. Dieses Verhalten lässt sich mit der Anweisung [RegexMinimal](./regexminimal.md) ändern.

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.56 | Neu in dieser Version |
