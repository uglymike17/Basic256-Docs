---
title: "Espressioni booleane"
sidebar_label: "Espressioni booleane"
---

## Espressioni booleane

Un'espressione booleana è un'espressione che risponde a una domanda di tipo vero o falso.

BASIC-256 non ha un tipo booleano a parte. Vero è il numero intero **1** e falso è il numero intero **0** (vedi [Costanti booleane](./booleanconstants.md)), quindi un'espressione booleana è un'espressione intera il cui valore è uno di questi due. La risposta può quindi essere memorizzata in una variabile, stampata o persino sommata.

    print 3 > 2
    print 3 = 2
    print (3 > 2) + (4 > 3)

mostra

    1
    0
    2

Le espressioni booleane si costruiscono con gli [operatori di confronto](./comparisonoperators.md), gli [operatori logici](./logicaloperators.md), le costanti **true** e **false**, e qualunque funzione che risponda a una domanda vero/falso, come [Exists](./exists.md) o [IsNumeric](./isnumeric.md).

### Quando un valore conta come vero

Ovunque sia atteso un valore vero o falso — in un [If](./if.md), un [While](./while.md) o un [Until](./do.md), o da una delle due parti di NOT, AND, OR e XOR — si può usare qualunque valore. Viene valutato così:

|  |  |
|----|----|
| Valore | Conta come |
| Un numero intero | Vero quando non è zero. |
| Un numero decimale | Vero quando differisce da zero per più di 0.00000001. Un numero più piccolo, come 0.000000001, conta come **falso**. |
| Una stringa | Vera quando non è vuota. Ogni stringa non vuota è vera, compresi “0” e “false”. |
| Una variabile a cui non è mai stato assegnato un valore | Falso. |
| Un array o una map | Non consentito. Il programma si ferma con “Unable to convert to a Boolean”. |

### Come si confrontano due valori

Che cosa confronta davvero un confronto dipende dai tipi dei due valori:

|  |  |
|----|----|
| I due valori | Vengono confrontati |
| Due numeri interi | Esattamente. |
| Due stringhe | Carattere per carattere, secondo i codici dei caratteri. Il confronto distingue maiuscole e minuscole e “Z” viene prima di “a”. |
| Qualsiasi altra combinazione | Come numeri decimali, e contano come uguali quando non differiscono per più di 0.00000001. |

L'ultima riga copre anche una stringa confrontata con un numero: la stringa viene prima convertita in numero, e una stringa che non è un numero conta come 0 e segnala “Unable to convert to a number”.

    print "10" = 10
    print "abc" < "abd"
    print "Z" < "a"
    print 0.1 + 0.2 = 0.3

mostra

    1
    1
    1
    1

L'ultima riga non dà quello che danno la maggior parte dei linguaggi di programmazione. In aritmetica binaria 0.1 + 0.2 non è esattamente 0.3, ma la differenza è molto più piccola di 0.00000001, quindi BASIC-256 considera uguali i due valori.

### Entrambe le parti vengono sempre valutate

AND e OR non si fermano prima. Entrambe le parti vengono calcolate prima di applicare l'operatore, anche quando la parte sinistra ha già deciso la risposta. Una chiamata di funzione a destra di un AND avviene quindi sempre.

### Non sono gli operatori bit a bit

NOT, AND, OR e XOR lavorano sulla verità di un valore intero. Gli [operatori bit a bit](./bitwiseoperators.md) lavorano sui singoli bit di un numero. Non sono intercambiabili:

    print 6 and 3
    print 6 & 3

mostra

    1
    2

Sei e tre sono entrambi diversi da zero, quindi sono entrambi veri e “6 and 3” è vero. I bit di sei (110) e di tre (011) hanno un solo bit in comune, quindi “6 & 3” vale due.

### Vedi anche

[Bitwise Operators](./bitwiseoperators.md), [Boolean Constants](./booleanconstants.md), [Case](./case.md), [Comparison Operators](./comparisonoperators.md), [Do / Until](./do.md), [Expressions](./expressions.md), [If](./if.md), [IsNumeric](./isnumeric.md), [Logical Operators](./logicaloperators.md), [String Expressions](./stringexpressions.md), [Variables](./variables.md), [While](./while.md)

### Disponibilità

Presente in BASIC-256 ma mai descritto — questa pagina era vuota. Scritta a partire dal codice sorgente del [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
