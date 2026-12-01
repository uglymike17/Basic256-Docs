---
title: "Zeichenkettenoperatoren"
sidebar_label: "Zeichenkettenoperatoren"
---

#### Zeichenkettenoperatoren

Zeichenkettenoperatoren führen eine Operation aus, die Verkettung heißt. Verkettung bedeutet, zwei oder mehr Zeichenketten zu einer längeren zusammenzufügen.

| Zeichenkettenoperatoren |  |  |  |
|----|----|----|----|
| Operator | Name | Beispiel | Bemerkungen |
| ; | Verkettung | a ; b | Verkettet immer (wandelt Zahlen in Zeichenketten um) |
| \+ | Verkettung | a + b | Hängt b an das Ende von a (wenn a oder b oder beide keine Zahlen sind, siehe [IsNumeric](./isnumeric.md)). |
| & | Verkettung | a & b | Hängt b an das Ende von a (wenn a oder b oder beide keine Zahlen sind, siehe [IsNumeric](./isnumeric.md)). |
| \* | Wiederholung | a \* i | Wiederholt die Zeichenkette a i-mal (i ganzzahlig). Ist i \<= 0, wird eine leere Zeichenkette zurückgegeben. |

### Versionsgeschichte

|         |                                                       |
|---------|-------------------------------------------------------|
| 2.0.0.0 | Wiederholung von Zeichenketten mit dem Operator ‚\*‘ hinzugefügt. |
