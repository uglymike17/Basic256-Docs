---
title: "Bitsgewijze operatoren"
sidebar_label: "Bitsgewijze operatoren"
---

#### Bitsgewijze operatoren

Bitsgewijze operatoren werken alleen met lange gehele getallen (sinds 1.99.99.19) tussen −9.223.372.036.854.775.808 en 9.223.372.036.854.775.807. Gebruik je een getal buiten dat bereik, dan krijg je waarschuwingen, fouten of onverwachte resultaten.

| Bitsgewijze operatoren |                           |           |                                                                                                                                                                                  |
|------------------------|---------------------------|-----------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Operator               | Naam                      | Voorbeeld | Opmerkingen                                                                                                                                                                      |
| ~                      | Bitsgewijze negatie       | ~a        |                                                                                                                                                                                  |
| &                      | Bitsgewijze En            | a & b     | Geeft de bits terug die zowel in geheel getal a als in geheel getal b aan staan. Zijn een of beide waarden strings, dan plakt de ampersand de strings aan elkaar tot één string. |
| \|                     | Bitsgewijze Of            | a \| b    | Geeft de bits terug van geheel getal a of geheel getal b.                                                                                                                        |
| \<\<                   | Bits naar links schuiven  | a \<\< b  | Geeft de bits van geheel getal a terug, b plaatsen naar links geschoven. Elke plaats verdubbelt de waarde.                                                                       |
| \>\>                   | Bits naar rechts schuiven | a \>\> b  | Geeft de bits van geheel getal a terug, b plaatsen naar rechts geschoven. Elke plaats halveert de waarde; de bits die er aan het einde afvallen, gaan verloren.                  |

De twee schuifoperatoren hebben meer voorrang dan `&` en `|`, maar minder dan `+` en `-`: `a + b << c` betekent dus `(a + b) << c`. Zie [Volgorde van de bewerkingen](./orderofoperators.md).

Een negatief aantal plaatsen schuift de andere kant op: `a << -2` geeft hetzelfde als `a >> 2`. Schuiven over 64 plaatsen of meer geeft 0.

Schuiven werkt op het bitpatroon van de waarde, zonder het teken uit te breiden. Een schuif naar rechts neemt het tekenbit nooit mee naar beneden, dus `-8 >> 1` geeft een groot positief getal in plaats van -4 — gebruik `\` ([gehele deling](./arithmeticoperators.md)) als je wilt halveren en het teken wilt houden. Een schuif naar links kan een bit op de plaats van het teken zetten en zo een negatief resultaat geven.
