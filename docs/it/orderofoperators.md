---
title: "Ordine delle operazioni"
sidebar_label: "Ordine delle operazioni"
---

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
