---
title: "Operatori di variabile"
sidebar_label: "Operatori di variabile"
---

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
