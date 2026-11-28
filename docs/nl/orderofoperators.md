---
title: "Volgorde van de bewerkingen"
sidebar_label: "Volgorde van de bewerkingen"
---

#### Volgorde van de bewerkingen

Operatoren worden uitgerekend volgens strenge regels. Die regels heten de “volgorde van de bewerkingen” (de voorrangsregels).

| Volgorde van de bewerkingen |                      |                                                      |
|-----------------------------|----------------------|------------------------------------------------------|
| Niveau                      | Operatoren           | Soort/Beschrijving                                   |
| 1                           | ( )                  | Haakjes                                              |
| 2                           | ^                    | Machtsverheffing                                     |
| 3                           | \- ~                 | Min-teken en bitsgewijze negatie (NOT)               |
| 4                           | \* / \\ % mod        | Vermenigvuldigen, delen, gehele deling en rest (Mod) |
| 5                           | \+ -                 | Optellen/aaneenschakelen en aftrekken                |
| 6                           | \<\< \>\>            | Bits naar links en naar rechts schuiven              |
| 7                           | & \|                 | Bitsgewijze En en bitsgewijze Of                     |
| 8                           | cross                | Uitwendig product van vectoren                       |
| 9                           | dot                  | Inwendig product van vectoren                        |
| 10                          | \< \<= \> \>= = \<\> | Vergelijken (getallen en strings)                    |
| 11                          | NOT                  | Logische Niet                                        |
| 12                          | AND                  | Logische En                                          |
| 13                          | OR XOR               | Logische Of en logische exclusieve Of                |
| 14                          | ;                    | Aaneenschakelen                                      |

De operator `;` om aan elkaar te plakken heeft de laagste voorrang van allemaal, dus `a ; b or c` wordt uitgerekend als `a ; (b or c)`. Gebruik haakjes als je `(a ; b) or c` bedoelt.
