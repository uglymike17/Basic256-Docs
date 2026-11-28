---
title: "Zfill"
sidebar_label: "Zfill"
---

## zfill (Functie)

### Formaat

**zfill** ( [tekst_uitdrukking](./stringexpressions.md), [lengte_uitdrukking](./integerexpressions.md))

geeft [tekst_uitdrukking](./stringexpressions.md) terug

### Beschrijving

Geeft een rechts uitgelijnde string terug van minstens [lengte_uitdrukking](./integerexpressions.md) tekens, met nullen links aangevuld. Een getal wordt eerst een string, en een string die al lang genoeg is, krijg je ongewijzigd terug. Een minteken telt als elk ander teken, dus zfill(-5, 4) is "00-5". Het is hetzelfde als **rjust** ( [tekst_uitdrukking](./stringexpressions.md), [lengte_uitdrukking](./integerexpressions.md), “0”).

### Voorbeeld

    print zfill(7, 3)
    print zfill("42", 5)
    print zfill(12345, 3)

toont

    007
    00042
    12345

### Zie ook

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Geschiedenis

|       |                      |
|-------|----------------------|
| 2.0.0 | Nieuw in deze versie |
