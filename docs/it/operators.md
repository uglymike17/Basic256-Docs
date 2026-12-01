---
title: "Operatori"
sidebar_label: "Operatori"
---

## Operatori

Che cosa sono un'operazione e un operatore…

#### Operatori aritmetici

Gli operatori aritmetici sono semplicemente le operazioni della matematica di base con numeri interi e decimali (in virgola mobile).

| Operatori aritmetici |  |  |  |
|----|----|----|----|
| Operatore | Nome | Esempio | Commenti |
| \+ | Addizione | a + b | Somma due valori numerici. Se entrambi sono interi, il risultato è intero. Se uno o entrambi sono decimali, il risultato è decimale. Se uno o entrambi i valori sono stringhe, l'operatore più le concatena. |
| \- | Sottrazione | a - b | Sottrae due valori numerici. Se entrambi sono interi e l'operazione non va in overflow, viene restituito un intero; altrimenti il risultato è un numero decimale. |
| \* | Moltiplicazione | a \* b | Moltiplica i due numeri. Se entrambi sono interi e l'operazione non va in overflow, viene restituito un intero; altrimenti il risultato è un numero decimale. |
| / | Divisione | a / b | Restituisce, come numero decimale, quante volte b sta in a. |
| \\ | Divisione intera | a \\ b | Restituisce quante volte intere b sta in a. |
| % | Modulo | a % b | Restituisce il resto della divisione intera di a per b. |
| mod | Modulo | a mod b | Restituisce il resto della divisione intera di a per b. Forma a parole di `%`. |

#### Operatori di stringa

Gli operatori di stringa eseguono un'operazione chiamata concatenazione. Concatenare significa unire due o più stringhe per formarne una più lunga. Vedi [Operatori di stringa](./stringoperators.md).

### Cronologia

|         |                                              |
|---------|----------------------------------------------|
| 2.0.0.0 | Aggiunta la ripetizione di stringhe con l'operatore “\*”. |

#### Operatori di confronto

Gli operatori di confronto confrontano due valori e restituiscono un valore [booleano](./booleanconstants.md) (vero/falso). Si usano soprattutto in istruzioni come [If](./if.md), [Case](./case.md) e [While](./while.md).

| Operatori di confronto |  |  |  |
|----|----|----|----|
| Operatore | Nome | Esempio | Commenti |
| = | Uguale | a = b | Restituisce vero se i due valori sono uguali |
| \< | Minore di | a \< b |  |
| \> | Maggiore di | a \> b |  |
| \<= | Minore o uguale | a \<= b |  |
| \>= | Maggiore o uguale | a \>= b |  |
| \<\> | Diverso | a \<\> b |  |

#### Operatori logici

Gli operatori logici lavorano su valori booleani (vero/falso). Questi valori arrivano spesso da [costanti booleane](./booleanconstants.md) e da [operatori di confronto](./comparisonoperators.md).

| Operatori logici  |                               |         |          |
|-------------------|-------------------------------|---------|----------|
| Operatore         | Nome                          | Esempio | Commenti |
| NOT               | Negazione logica              | NOT a   |          |
| AND               | Congiunzione logica           | a AND b |          |
| OR                | Disgiunzione logica           | a OR b  |          |
| XOR               | Disgiunzione logica esclusiva | a XOR b |          |

##### Not

Detto anche negazione booleana.

|           |       |
|-----------|-------|
| not true  | false |
| not false | true  |

##### And

Detto anche prodotto booleano.

|                 |       |
|-----------------|-------|
| false and false | false |
| false and true  | false |
| true and false  | false |
| true and true   | true  |

##### Or

Detto anche somma booleana.

|                |       |
|----------------|-------|
| false or false | false |
| false or true  | true  |
| true or false  | true  |
| true or true   | true  |

##### Xor

L'“o” esclusivo. “O la botte piena XOR la moglie ubriaca.”

|                 |       |
|-----------------|-------|
| false xor false | false |
| false xor true  | true  |
| true xor false  | true  |
| true xor true   | false |

#### Operatori di variabile

La maggior parte degli operatori lavora con una o due espressioni (interi, decimali, stringhe e valori booleani), ma ci sono alcuni operatori che lavorano specificamente con variabili, array ed elementi di array. Questi operatori cambiano direttamente il valore memorizzato in una variabile.

| Operatori di variabile |  |  |  |
|----|----|----|----|
| Operatore | Nome | Esempio | Commenti |
| = | Assegna un valore a una variabile | a = 9 |  |
|  |  | z = “Hola.” |  |
|  |  | q\$ = 9.9 |  |
| += | Somma a una variabile | a += 7 | Come a = a + 7 |
|  | Concatena a una variabile | f += “.” | Come f = f + “.” |
| -= | Sottrae da una variabile | a -= 9 | Come a = a - 9 |
| \*= | Moltiplica una variabile | a \*= 2 | Come a = a \* 2 |
| /= | Divide una variabile | a /= 8 | Come a = a / 8 |
| &= | AND bit a bit in una variabile | a &= 12 | Come a = a & 12. Se uno dei valori non è un numero, & concatena invece, quindi s\$ &= "x" aggiunge a una stringa. |
| ;= | Concatena a una variabile | f\$ ;= 9 | Come f\$ = f\$ ; 9. Concatena sempre, convertendo i numeri in stringhe. |
| ++ | Incremento prefisso | ++a | Incrementa (aggiunge uno a) la variabile e restituisce il valore dopo l'incremento. (Applicabile SOLO a variabili numeriche o elementi di array) |
| ++ | Incremento suffisso | a++ | Restituisce il valore della variabile e poi la incrementa di uno per la volta successiva in cui viene usata. (Applicabile SOLO a variabili numeriche o elementi di array) |
| – | Decremento prefisso | –a | Decrementa (toglie uno a) la variabile e restituisce il valore dopo il decremento. (Applicabile SOLO a variabili numeriche o elementi di array) |
| – | Decremento suffisso | a– | Restituisce il valore della variabile e poi la decrementa di uno per la volta successiva in cui viene usata. (Applicabile SOLO a variabili numeriche o elementi di array) |
| [fill](./fill.md) | Riempimento di array | a fill 99 | Riempie un array (precedentemente [dim](./dim.md)ensionato) con un unico valore (può essere un'espressione stringa o numerica) |

#### Operatori bit a bit

Gli operatori bit a bit funzionano solo con valori interi lunghi (dalla 1.99.99.19) nell'intervallo da −9.223.372.036.854.775.808 a 9.223.372.036.854.775.807. Usare un numero fuori da questo intervallo produce avvisi, errori e/o risultati imprevisti.

| Operatori bit a bit |  |  |  |
|----|----|----|----|
| Operatore | Nome | Esempio | Commenti |
| ~ | Negazione bit a bit | ~a |  |
| & | Congiunzione bit a bit | a & b | Restituisce i bit accesi sia nell'intero a sia nell'intero b. Se uno o entrambi i valori sono stringhe, l'operatore & le concatena in un'unica stringa. |
| \| | Disgiunzione bit a bit | a \| b | Restituisce i bit dell'intero a o dell'intero b. |
| \<\< | Scorrimento a sinistra | a \<\< b | Restituisce i bit dell'intero a spostati di b posizioni a sinistra. Ogni posizione raddoppia il valore. |
| \>\> | Scorrimento a destra | a \>\> b | Restituisce i bit dell'intero a spostati di b posizioni a destra. Ogni posizione dimezza il valore, scartando i bit che escono dalla fine. |

Un numero di posizioni negativo sposta nella direzione opposta, quindi `a << -2` dà lo stesso risultato di `a >> 2`. Spostare di 64 o più posizioni restituisce 0. Lo scorrimento non estende il segno, quindi `-8 >> 1` restituisce un grande numero positivo invece di -4; uno scorrimento a sinistra può spostare un bit nella posizione del segno e produrre un risultato negativo.

#### Operatori vettoriali

Gli operatori vettoriali fanno l'aritmetica dei vettori su normali [array](./arrays.md). Un vettore è solo un array di numeri — {x,y} in due dimensioni, {x,y,z} in tre — e tra le due parti deve coincidere solo il numero di elementi, non la forma.

| Operatori vettoriali |  |  |  |
|----|----|----|----|
| Operatore | Nome | Esempio | Commenti |
| [dot](./dot.md) | Prodotto scalare | a dot b | Restituisce un solo numero: i due vettori moltiplicati elemento per elemento e sommati. È zero esattamente quando sono perpendicolari. |
| [cross](./cross.md) | Prodotto vettoriale | a cross b | Con tre elementi ciascuno, restituisce il vettore perpendicolare a entrambi. Con due elementi ciascuno, restituisce il numero che dice in che verso ruotano. |
| [norm](./norm.md) | Lunghezza del vettore | norm(v) | Restituisce la lunghezza del vettore. Sempre un numero decimale. |
| [unit](./unit.md) | Vettore unitario | unit(v) | Restituisce lo stesso vettore ridotto a lunghezza uno — una direzione senza la distanza. |

Con numeri interi in ingresso, **dot** e **cross** danno un numero intero in uscita, come **a \* b**. Vedi [Operatori vettoriali](./vectoroperators.md) per il quadro completo.

### Cronologia

|         |                |
|---------|----------------|
| 2.2     | Nuovo in questa versione |

#### Ordine delle operazioni

Gli operatori vengono valutati secondo un rigido insieme di regole. Queste regole si chiamano “ordine delle operazioni”.

| Ordine delle operazioni |  |  |
|----|----|----|
| Livello | Operatori | Categoria/Descrizione |
| 1 | ( ) | Raggruppamento |
| 2 | ^ | Potenza |
| 3 | \- ~ | Meno unario e negazione bit a bit (NOT) |
| 4 | \* / \\ % mod | Moltiplicazione, divisione, divisione intera e resto (mod) |
| 5 | \+ - | Addizione/concatenazione e sottrazione |
| 6 | \<\< \>\> | Scorrimento dei bit a sinistra e a destra |
| 7 | & \| | AND bit a bit e OR bit a bit |
| 8 | cross | Prodotto vettoriale |
| 9 | dot | Prodotto scalare |
| 10 | \< \<= \> \>= = \<\> | Confronto (numerico e tra stringhe) |
| 11 | NOT | Negazione |
| 12 | AND | AND logico |
| 13 | OR XOR | OR logico e OR esclusivo logico |
| 14 | ; | Concatenazione |

L'operatore di concatenazione `;` lega meno di tutti gli altri operatori, quindi `a ; b or c` viene valutato come `a ; (b or c)`. Usa le parentesi quando intendi `(a ; b) or c`.

#### Collegamenti alle pagine separate

- [Operatori aritmetici](./arithmeticoperators.md)
- [Operatori di stringa](./stringoperators.md)
- [Operatori di confronto](./comparisonoperators.md)
- [Operatori booleani (logici)](./logicaloperators.md)
- [Operatori di variabile](./variableoperators.md)
- [Operatori bit a bit](./bitwiseoperators.md)
- [Operatori vettoriali](./vectoroperators.md)
- [Ordine delle operazioni](./orderofoperators.md)
