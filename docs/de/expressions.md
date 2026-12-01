---
title: "Ausdrücke"
sidebar_label: "Ausdrücke"
---

## Ausdrücke

Einen Ausdruck kann man sich als Kombination aus Konstanten (ganze Zahlen, Gleitkommazahlen und Zeichenketten), Funktionen (eingebauten und selbst definierten) und Operatoren vorstellen, die beim Auswerten einen einzigen Wert ergibt.

### Numerische Ausdrücke

Numerische Ausdrücke gibt es in BASIC-256 in zwei Arten: 1) ganze Zahlen und 2) Gleitkommazahlen. Sie entstehen aus [arithmetischen Operatoren](./arithmeticoperators.md) und Funktionen zusammen mit [numerischen Konstanten](./numericconstants.md) und [Variablen](./variables.md).

#### Ganzzahl-Ausdrücke

Ganzzahl-Ausdrücke sind Ausdrücke, die eine ganze Zahl liefern.

Beispiele:

| Ganzzahl-Ausdrücke  |
|---------------------|
| 10                  |
| ABS(-2345)          |
| int(9.987)          |
| 5\*8                |

Positive ganze Zahlen können auch binär (Basis 2), oktal (Basis 8) und hexadezimal (Basis 16) geschrieben werden. Binärwerten wird 0b vorangestellt (0b1110 = 14), Oktalwerten 0o (0o177 = 127) und Hexadezimalwerten 0x (0xff = 255).

#### Gleitkomma-Ausdrücke

Ausdrücke, die eine Dezimalzahl liefern, auch wenn sie auf .0 endet, heißen Gleitkomma-Ausdrücke.

Beispiele:

| Gleitkomma-Ausdrücke       |
|----------------------------|
| 3/7                        |
| float(56)                  |
| sin(2\*pi)                 |

Sehr große und sehr kleine Gleitkommazahlen können auch in wissenschaftlicher E-Schreibweise dargestellt werden (hinzugefügt in Version 0.9.9.46). <https://de.wikipedia.org/wiki/Wissenschaftliche_Notation>

| Wissenschaftliche E-Schreibweise |               |
|-----------------------|----------------|
| E-Schreibweise        | Dezimalzahl    |
| 2e0                   | 2              |
| 3e2                   | 300            |
| 1.234e10              | 12340000000    |
| -5.3e4                | -53000         |
| 2e-1                  | 0.2            |
| 5.12e-9               | 0.00000000512  |

### Zeichenketten-Ausdrücke

Zeichenketten-Ausdrücke liefern Text. Sie entstehen aus den [Zeichenkettenoperatoren](./stringoperators.md) und den Funktionen, die Text zurückgeben, angewendet auf [Zeichenkettenkonstanten](./stringconstants.md) und [Variablen](./variables.md). Siehe [Zeichenketten-Ausdrücke](./stringexpressions.md).

### Boolesche Ausdrücke

Boolesche Ausdrücke beantworten eine Ja-Nein-Frage. Sie entstehen aus den [Vergleichsoperatoren](./comparisonoperators.md) und den [logischen Operatoren](./logicaloperators.md). Es gibt keinen eigenen booleschen Typ: Wahr ist die Zahl 1 und falsch die Zahl 0. Siehe [Boolesche Ausdrücke](./booleanexpressions.md).

### Reguläre Ausdrücke

Reguläre Ausdrücke sind ganz normale Zeichenketten, haben aber ein bestimmtes Format, das beim Suchen und Ersetzen von Text verwendet wird.
