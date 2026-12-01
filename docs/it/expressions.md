---
title: "Espressioni"
sidebar_label: "Espressioni"
---

## Espressioni

Un'espressione può essere vista come una combinazione di costanti (intere, decimali e stringhe), funzioni (del linguaggio o definite dall'utente) e operatori che, quando l'espressione viene valutata, producono un unico valore.

### Espressioni numeriche

Le espressioni numeriche di BASIC-256 sono di due tipi: 1) intere e 2) decimali (in virgola mobile). Si costruiscono usando gli [operatori aritmetici](./arithmeticoperators.md) e le funzioni con [costanti numeriche](./numericconstants.md) e [variabili](./variables.md).

#### Espressioni intere

Le espressioni intere sono espressioni che restituiscono un numero intero.

Esempi:

| Espressioni intere |
|---------------------|
| 10                  |
| ABS(-2345)          |
| int(9.987)          |
| 5\*8                |

I valori interi positivi si possono scrivere anche in binario (base 2), ottale (base 8) ed esadecimale (base 16). I valori binari iniziano con 0b (0b1110 = 14), quelli ottali con 0o (0o177 = 127) e quelli esadecimali con 0x (0xff = 255).

#### Espressioni decimali

Le espressioni che restituiscono un numero decimale, anche se termina con .0, si chiamano espressioni decimali (in virgola mobile).

Esempi:

| Espressioni decimali |
|----------------------------|
| 3/7                        |
| float(56)                  |
| sin(2\*pi)                 |

Numeri decimali molto grandi o molto piccoli si possono rappresentare anche in notazione scientifica E (aggiunta nella versione 0.9.9.46). <https://it.wikipedia.org/wiki/Notazione_scientifica>

| Notazione scientifica E |                |
|-----------------------|----------------|
| Notazione E           | Numero decimale |
| 2e0                   | 2              |
| 3e2                   | 300            |
| 1.234e10              | 12340000000    |
| -5.3e4                | -53000         |
| 2e-1                  | 0.2            |
| 5.12e-9               | 0.00000000512  |

### Espressioni stringa

Le espressioni stringa restituiscono testo. Si costruiscono con gli [operatori di stringa](./stringoperators.md) e le funzioni che restituiscono testo, a partire da [costanti stringa](./stringconstants.md) e [variabili](./variables.md). Vedi [Espressioni stringa](./stringexpressions.md).

### Espressioni booleane

Le espressioni booleane rispondono a una domanda vero/falso. Si costruiscono con gli [operatori di confronto](./comparisonoperators.md) e gli [operatori logici](./logicaloperators.md). Non c'è un tipo booleano a parte: vero è il numero 1 e falso è il numero 0. Vedi [Espressioni booleane](./booleanexpressions.md).

### Espressioni regolari

Le espressioni regolari sono normali stringhe, ma con un formato particolare usato per cercare e sostituire testo.
