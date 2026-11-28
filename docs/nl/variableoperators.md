---
title: "Operatoren voor variabelen"
sidebar_label: "Operatoren voor variabelen"
---

#### Operatoren voor variabelen

De meeste operatoren werken met een of twee uitdrukkingen (gehele getallen, decimale getallen, strings en booleaanse waarden), maar er zijn een paar operatoren die speciaal werken met variabelen, tabellen en elementen van tabellen. Die operatoren veranderen rechtstreeks de waarde die in een variabele zit.

| Operatoren voor variabelen |                                    |             |                                                                                                                                                                                            |
|----------------------------|------------------------------------|-------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Operator                   | Naam                               | Voorbeeld   | Opmerkingen                                                                                                                                                                                |
| =                          | Een waarde in een variabele zetten | a = 9       |                                                                                                                                                                                            |
|                            |                                    | z = “Hola.” |                                                                                                                                                                                            |
|                            |                                    | q\$ = 9.9   |                                                                                                                                                                                            |
| +=                         | Optellen bij een variabele         | a += 7      | Hetzelfde als a = a + 7                                                                                                                                                                    |
|                            | Aanplakken aan een variabele       | f += “.”    | Hetzelfde als f = f + “.”                                                                                                                                                                  |
| -=                         | Aftrekken van een variabele        | a -= 9      | Hetzelfde als a = a - 9                                                                                                                                                                    |
| \*=                        | Een variabele vermenigvuldigen     | a \*= 2     | Hetzelfde als a = a \* 2                                                                                                                                                                   |
| /=                         | Een variabele delen                | a /= 8      | Hetzelfde als a = a / 8                                                                                                                                                                    |
| &=                         | Bitsgewijze En in een variabele    | a &= 12     | Hetzelfde als a = a & 12. Is een van de waarden geen getal, dan plakt de ampersand aan elkaar: s\$ &= "x" zet dus tekst achter een string.                                                 |
| ;=                         | Aanplakken aan een variabele       | f\$ ;= 9    | Hetzelfde als f\$ = f\$ ; 9. Plakt altijd aan elkaar en zet getallen om naar strings.                                                                                                      |
| ++                         | Ophogen vooraf                     | ++a         | Verhoogt de variabele (telt er één bij op) en geeft de waarde na het ophogen terug. (Mag ALLEEN bij numerieke variabelen of elementen van tabellen.)                                       |
| ++                         | Ophogen achteraf                   | a++         | Geeft de waarde van de variabele terug en verhoogt de variabele daarna met één, voor de volgende keer dat je ze gebruikt. (Mag ALLEEN bij numerieke variabelen of elementen van tabellen.) |
| --                         | Verlagen vooraf                    | --a         | Verlaagt de variabele (trekt er één af) en geeft de waarde na het verlagen terug. (Mag ALLEEN bij numerieke variabelen of elementen van tabellen.)                                         |
| --                         | Verlagen achteraf                  | a--         | Geeft de waarde van de variabele terug en verlaagt de variabele daarna met één, voor de volgende keer dat je ze gebruikt. (Mag ALLEEN bij numerieke variabelen of elementen van tabellen.) |
| [fill](./fill.md)          | Tabel vullen                       | a fill 99   | Vult een tabel (die eerder met [dim](./dim.md) gedimensioneerd werd) met één waarde (een string of een numerieke uitdrukking).                                                             |
