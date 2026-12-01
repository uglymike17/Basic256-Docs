---
title: "Explode"
sidebar_label: "Explode"
---

## Explode (Funktion)

### Format

Variable = **explode** ( [Zeichenketten_Ausdruck](./stringexpressions.md) , [Trennzeichen_Ausdruck](./stringexpressions.md) )\
Variable = **explode** ( [Zeichenketten_Ausdruck](./stringexpressions.md) , [Trennzeichen_Ausdruck](./stringexpressions.md) , [boolescher_Ausdruck](./booleanexpressions.md) )\
gibt eine [Liste](./lists.md) von Zeichenketten zurück. Meist wird diese Funktion verwendet, um ein Array anzulegen.

### Beschreibung

Zerlegt den [Zeichenketten_Ausdruck](./stringexpressions.md) überall dort in Teilzeichenketten, wo der [Trennzeichen_Ausdruck](./stringexpressions.md) vorkommt.

Optional kannst du einen booleschen Wert angeben, mit dem bei der Suche Groß- und Kleinbuchstaben gleich behandelt werden.

### Beispiel

    # an Leerzeichen zerlegen
    a$ = "We all live in a yellow submarine."
    print a$
    w$ = explode(a$," ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # an A oder a zerlegen
    a$ = "klj;lkjalkjAlkj;"
    print a$
    w$ = explode(a$,"A",true)
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # Zahlen am Komma zerlegen
    a$="1,2,3,77,foo,9.987,6.45"
    print a$
    n = explode(a$,",")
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
    w$[6]=submarine.
    klj;lkjalkjAlkj;
    w$[0]=klj;lkj
    w$[1]=lkj
    w$[2]=lkj;
    1,2,3,77,foo,9.987,6.45
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=77
    n[4]=foo
    n[5]=9.987
    n[6]=6.45

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|            |                                                          |
|------------|----------------------------------------------------------|
| 0.9.6.55   | Neu in dieser Version                                           |
| 1.99.99.55 | explode darf jetzt überall verwendet werden, wo eine Liste stehen darf |
