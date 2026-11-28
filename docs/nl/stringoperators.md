---
title: "Stringoperatoren"
sidebar_label: "Stringoperatoren"
---

#### Stringoperatoren

Stringoperatoren voeren een bewerking uit die concatenatie (aaneenschakelen) heet. Bij concatenatie plak je twee of meer strings aan elkaar tot een langere string.

| Stringoperatoren |                 |           |                                                                                                    |
|------------------|-----------------|-----------|----------------------------------------------------------------------------------------------------|
| Operator         | Naam            | Voorbeeld | Opmerkingen                                                                                        |
| ;                | Aaneenschakelen | a ; b     | Plakt altijd aan elkaar (zet getallen om naar strings)                                             |
| \+               | Aaneenschakelen | a + b     | Plakt b achter a (als a of b, of allebei, geen getal zijn; zie [IsNumeric](./isnumeric.md)).       |
| &                | Aaneenschakelen | a & b     | Plakt b achter a (als a of b, of allebei, geen getal zijn; zie [IsNumeric](./isnumeric.md)).       |
| \*               | Herhalen        | a \* i    | Herhaalt string a, i keer (i is een geheel getal). Is i \<= 0, dan krijg je een lege string terug. |

### Geschiedenis

|         |                                                       |
|---------|-------------------------------------------------------|
| 2.0.0.0 | Herhalen van strings met de operator ‘\*’ toegevoegd. |
