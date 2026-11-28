---
title: "Midx"
sidebar_label: "Midx"
---

## MidX (Functie)

### Formaat

**midx** ( [hooiberg_tekst_uitdrukking](./stringexpressions.md) , [reguliere_uitdrukking](./regularexpressions.md) )\
**midx** ( [hooiberg_tekst_uitdrukking](./stringexpressions.md) , [reguliere_uitdrukking](./regularexpressions.md) , [start_uitdrukking](./integerexpressions.md) )

geeft [tekst_uitdrukking](./stringexpressions.md) terug

### Beschrijving

Geeft het eerste stuk van de string terug dat overeenkomt met de reguliere uitdrukking. Komt de uitdrukking met niets overeen, dan krijg je de lege string “” terug. Je kan ook een beginpositie opgeven waar het zoeken moet starten, [start_uitdrukking](./integerexpressions.md); die mag je weglaten.

### Opmerking

De posities in een string beginnen bij 1.

### Voorbeeld

    print midx("HeLLo", "[Ll]o")
    print midx("Hello, Kitti","[Ii]",10)

toont

    Lo
    i

### Opmerkingen

Standaard zijn reguliere uitdrukkingen “gulzig” (greedy). Dat kan je veranderen met de opdracht [RegexMinimal](./regexminimal.md).

### Zie ook

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Geschiedenis

|            |                              |
|------------|------------------------------|
| 1.1.2.7    | Nieuw in deze versie         |
| 1.99.99.53 | Beginpositie \< 0 toegevoegd |
