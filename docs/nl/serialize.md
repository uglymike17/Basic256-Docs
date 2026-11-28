---
title: "Serialize"
sidebar_label: "Serialize"
---

## Serialize (Functie)

### Formaat

**serialize** ( [variabele\[](./arrays.md)\] )\
**serialize** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

geeft [tekst_uitdrukking](./stringexpressions.md) terug

### Beschrijving

De opdracht serialize maakt een string waarin de dimensies, de types en de waarden van een tabel gecodeerd zijn. De functie [Unserialize](./unserialize.md) neemt zo'n “geserialiseerde” string en geeft een tabel of lijst terug.

Programmeurs maken vaak een geserialiseerde string om de waarden van een tabel in een gegevensbestand of een databasetabel te bewaren.

#### Vorm van de geserialiseerde tabel

De string met de gegevens van de tabel is een reeks waarden, gescheiden door een dubbelepunt ‘:’. De eerste waarde is het aantal rijen en de tweede het aantal kolommen. Een eendimensionale tabel heeft één rij (1), met de lengte in de tweede waarde. Daarna volgen de elementen van de tabel. Het eerste teken van elke waarde geeft het type gegevens aan (‘0’ - geen waarde, ‘1’ - geheel getal, ‘2’ - decimaal getal en ‘3’ - string). Daarna komen de eigenlijke gegevens. Strings worden omgezet naar hexadecimaal, zodat Unicode en speciale tekens ongewijzigd bewaard worden. De strings die je terugkrijgt bevatten ALLEEN ‘:’, ‘.’, ‘0’-‘9’ en ‘a’-‘f’.

De tabel {1,2,3,4,5.555,“six”} wordt geserialiseerd tot “1:6:11:12:13:14:25.555:3736978” en de tabel {{1,2},{3,4}} tot “2:2:11:12:13:14”.

### Voorbeeld

    dim a(3,4)
    a[0,0] = 0
    a[1,1] = 1
    a[2,2] = 2
    a[0,1] = 'string with "quotes"'
    a[1,2] = 1.234

    stuff = serialize(a[])
    print stuff

    dim c = unserialize(stuff)
    # de tabel c is een precieze kopie van de tabel a

toont

    3:4:10:3737472696e672077697468202271756f74657322:0:0:0:11:21.234:0:0:0:12:0

### Zie ook

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Geschiedenis

|            |                                                               |
|------------|---------------------------------------------------------------|
| 1.99.99.66 | Nieuw in deze versie                                          |
| 1.99.99.72 | de \[\] zijn nu verplicht als je een tabelvariabele doorgeeft |
