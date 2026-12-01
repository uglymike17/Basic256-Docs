---
title: "Espressioni stringa"
sidebar_label: "Espressioni stringa"
---

## Espressioni stringa

Un'espressione stringa è un'espressione il cui valore è testo. Si costruisce a partire da [costanti stringa](./stringconstants.md), [variabili](./variables.md), gli [operatori di stringa](./stringoperators.md) e le molte funzioni che restituiscono testo.

### Scrivere il testo vero e proprio

Una costante stringa si può scrivere tra virgolette doppie o tra virgolette singole. Una costante non può contenere il carattere di virgolette che l'ha aperta né andare oltre la fine della riga, quindi è il secondo tipo di virgolette che permette di mettere un carattere di virgolette dentro il testo:

    print "it's a nice day"
    print 'she said "hello"'

mostra

    it's a nice day
    she said "hello"

### Unire testo

Quattro operatori costruiscono stringhe più lunghe. La tabella completa è nella pagina [Operatori di stringa](./stringoperators.md); quello che conta quando si legge un'espressione è che tre di loro fanno due lavori diversi:

|  |  |
|----|----|
| Operatore | Che cosa fa |
| ; | Unisce sempre. I numeri vengono prima trasformati in testo. |
| \+ | Unisce quando una delle due parti è una stringa, somma quando entrambe sono numeri. |
| & | Unisce quando una delle due parti è una stringa, fa l'AND dei bit quando entrambe sono numeri. |
| \* | Ripete una stringa un certo numero di volte. |

La decisione si basa sul **tipo** di ciascun valore, non sul suo aspetto. Una stringa di cifre resta una stringa:

    print 12 + 3
    print "12" + 3
    a = "12" ; 3
    print a

mostra

    15
    123
    123

La ripetizione funziona con la stringa a sinistra e il numero di volte a destra. Scritto al contrario è una moltiplicazione, e il testo vale zero:

    print "ab" * 3

mostra

    ababab

Un numero di ripetizioni minore o uguale a zero produce una stringa vuota.

### Numeri trasformati in testo

Quando un numero viene unito a una stringa, viene convertito esattamente come lo convertirebbe [String](./string.md), rispettando il numero di cifre decimali impostato nelle Preferenze (dodici per impostazione predefinita), quindi un valore calcolato può non comparire con tutte le cifre che contiene.

### Quanto può essere lunga una stringa

Una stringa può contenere fino a 16777216 caratteri. Un'operazione che ne produrrebbe una più lunga segnala un errore e il risultato viene tagliato a quella lunghezza.

### Confrontare testo

Confrontare due stringhe con =, \<\>, \<, \>, \<= o \>= dà una risposta vera o falsa invece che un testo; le regole, compreso ciò che accade quando si confronta una stringa con un numero, sono nella pagina [Espressioni booleane](./booleanexpressions.md).

### Funzioni che restituiscono testo

[Chr](./chr.md), [Implode](./implode.md), [Left](./left.md), [Lower](./lower.md), [Ltrim](./ltrim.md), [Mid](./mid.md), [Replace](./replace.md), [Right](./right.md), [Rtrim](./rtrim.md), [String](./string.md), [ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToRadix](./toradix.md), [Trim](./trim.md) e [Upper](./upper.md) restituiscono tutte una stringa. [Instr](./instr.md), [Length](./length.md) e [Asc](./asc.md) accettano stringhe ma restituiscono un numero.

Alcune funzioni di stringa accettano un'[espressione regolare](./regularexpressions.md) invece di testo semplice da cercare.

### Vedi anche

[Asc](./asc.md), [Boolean Expressions](./booleanexpressions.md), [Chr](./chr.md), [Expressions](./expressions.md), [Explode](./explode.md), [Instr](./instr.md), [IsNumeric](./isnumeric.md), [Left](./left.md), [Length](./length.md), [Mid](./mid.md), [Print](./print.md), [Regular Expressions](./regularexpressions.md), [Right](./right.md), [String](./string.md), [String Constants](./stringconstants.md), [String Operators](./stringoperators.md), [Variables](./variables.md)

### Disponibilità

Presente in BASIC-256 ma mai descritto — questa pagina era vuota. Scritta a partire dal codice sorgente del [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
