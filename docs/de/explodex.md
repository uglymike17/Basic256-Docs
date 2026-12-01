---
title: "Explodex"
sidebar_label: "Explodex"
---

## Explodex (Funktion)

### Format

Variable = **explodex** ( [Zeichenketten_Ausdruck](./stringexpressions.md) , [regulärer_Ausdruck](./regularexpressions.md) )

gibt eine [Liste](./lists.md) von Zeichenketten zurück, die einer [Variable](./variables.md) zugewiesen oder überall dort verwendet werden muss, wo eine Liste stehen darf.

### Beschreibung

Zerlegt den [Zeichenketten_Ausdruck](./stringexpressions.md) überall dort in Teilzeichenketten, wo der reguläre Ausdruck [regulärer_Ausdruck](./regularexpressions.md) passt. Die Teilzeichenketten werden in dem Array gespeichert, das in der Zuweisung steht. Das Array wird genau auf die Größe gebracht, die für alle Teilzeichenketten nötig ist. Anders als EXPLODE kann EXPLODEX bestimmte Varianten (Groß-/Kleinschreibung, Schreibweise usw.) ignorieren, siehe das Beispiel unten mit ”\[Aa\]\[Nn\]\[Dd\]”.

Enthält der reguläre Ausdruck einfangende Gruppen (in Klammern), steht im zurückgegebenen Array unter Index 0 die gesamte vom regulären Ausdruck gefundene Zeichenkette und in den folgenden Elementen jede der eingefangenen Gruppen.

### Beispiel

    # am regulären Ausdruck //[,]* // zerlegen
    a$ = "We all live in a yellow submarine, yellow submarine, yellow, submarine."
    w$ = explodex(a$,"[,]* ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # am regulären Ausdruck //[Aa][Nn][Dd]// zerlegen
    a$="1 and 2 AND 3 and 5 aND 99 AND 8.88 aNd 6.45"
    n = explodex(a$,"[Aa][Nn][Dd]")
    for t = 0 to n[?]-1
       print "n["+t+"]=" + n[t]
    next t

zeigt

    We all live in a yellow submarine.
    w$[0]=We
    w$[1]=all
    w$[2]=live
    w$[3]=in
    w$[4]=a
    w$[5]=yellow
    w$[6]=submarine
    w$[7]=yellow
    w$[8]=submarine
    w$[9]=yellow
    w$[10]=submarine.
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=5
    n[4]=99
    n[5]=8.88
    n[6]=6.45

### Hinweise

Reguläre Ausdrücke sind standardmäßig „gierig“. Dieses Verhalten lässt sich mit der Anweisung [RegexMinimal](./regexminimal.md) ändern.

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|            |                                                                  |
|------------|------------------------------------------------------------------|
| 0.9.6.56   | Neu in dieser Version                                            |
| 1.99.99.9  | Einfangende Gruppen in regulären Ausdrücken hinzugefügt          |
| 1.99.99.55 | explode darf jetzt überall verwendet werden, wo eine Liste stehen darf |
