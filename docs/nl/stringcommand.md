---
title: "Werken met strings"
sidebar_label: "Werken met strings"
---

## Werken met strings (overzicht)

Een **string** is een stuk tekst: een woord, een zin, een naam of zelfs één letter. Op deze pagina vind je alle functies om met strings te werken: stukken eruit halen, zoeken, vervangen, opsplitsen en netjes opmaken. Klik op een naam om de volledige uitleg met een voorbeeld te lezen.

Een paar dingen om te weten voor je begint:

- Twee strings plak je aan elkaar met `+` of `&`: `"Hallo " + naam$`.
- De letters van een string tellen vanaf **1**: in `"BASIC"` is de B letter 1.
- De functies waarvan de naam op een **x** eindigt (Instrx, Countx, Midx, Replacex, Explodex), zoeken met een **reguliere uitdrukking**: een patroon zoals "drie cijfers na elkaar". Met [RegexMinimal](./regexminimal.md) stel je in hoeveel tekst zo'n patroon neemt.

### Stukken uit een string halen

| Functie | Wat doet het |
|----|----|
| [Left](./left.md) | Een aantal letters van links. |
| [Length](./length.md) | Hoe lang is een string? |
| [Mid](./mid.md) | Een stuk uit het midden. |
| [Midx](./midx.md) | Het eerste stuk dat bij een patroon past. |
| [Right](./right.md) | Een aantal letters van rechts. |

### Zoeken en tellen

| Functie | Wat doet het |
|----|----|
| [Count](./count.md) | Hoeveel keer staat de naald in de hooiberg? |
| [Countx](./countx.md) | Hoeveel keer past een patroon in de hooiberg? |
| [Instr](./instr.md) | Waar staat de naald in de hooiberg? |
| [Instrx](./instrx.md) | Waar past een patroon in de hooiberg? |

### Vervangen en veranderen

| Functie | Wat doet het |
|----|----|
| [Lower](./lower.md) | Alles in kleine letters. |
| [Replace](./replace.md) | Vervangt een stuk tekst door een ander. |
| [Replacex](./replacex.md) | Vervangt alles wat bij een patroon past. |
| [Upper](./upper.md) | ALLES IN HOOFDLETTERS. |

### Opsplitsen en samenvoegen

| Functie | Wat doet het |
|----|----|
| [Explode](./explode.md) | Knipt een string in stukken op een scheidingsteken en geeft een tabel terug. |
| [Explodex](./explodex.md) | Knipt een string in stukken op een patroon. |
| [Implode](./implode.md) | Plakt de elementen van een tabel samen tot één string. |

### Netjes opmaken

| Functie | Wat doet het |
|----|----|
| [Ljust](./ljust.md) | Links uitlijnen: vult rechts aan tot een vaste lengte. |
| [LTrim](./ltrim.md) | Haalt de spaties links weg. |
| [Rjust](./rjust.md) | Rechts uitlijnen: vult links aan tot een vaste lengte. |
| [RTrim](./rtrim.md) | Haalt de spaties rechts weg. |
| [Trim](./trim.md) | Haalt de spaties aan beide kanten weg. |
| [Zfill](./zfill.md) | Vult links aan met nullen: `007`. |

### Letters, codes en getallen

| Functie | Wat doet het |
|----|----|
| [Asc](./asc.md) | De code van een letter (bijvoorbeeld 65 voor A). |
| [Chr](./chr.md) | De letter bij een code (bijvoorbeeld A bij 65). |
| [String](./string.md) | Maakt van een getal een string. |

Om van een string weer een getal te maken, gebruik je [Int](./int.md) of [Float](./float.md). [IsNumeric](./isnumeric.md) vertelt je eerst of dat kan.

### Andere

| Functie | Wat doet het |
|----|----|
| [MD5](./md5.md) | Maakt een "vingerafdruk" van een string: een code die verandert als er ook maar één letter anders is. |
| [Serialize](./serialize.md) | Zet een hele tabel om in één string, bijvoorbeeld om te bewaren in een bestand. |
| [Unserialize](./unserialize.md) | Maakt van zo'n string weer een tabel. |

------------------------------------------------------------------------

[Begin](./start.md)
