---
title: "Operatori bit a bit"
sidebar_label: "Operatori bit a bit"
---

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

I due operatori di scorrimento legano più strettamente di `&` e `|`, ma meno di `+` e `-`, quindi `a + b << c` significa `(a + b) << c`. Vedi l'[ordine delle operazioni](./orderofoperators.md).

Un numero di posizioni negativo sposta nella direzione opposta, quindi `a << -2` dà lo stesso risultato di `a >> 2`. Spostare di 64 o più posizioni restituisce 0.

Lo scorrimento agisce sullo schema di bit del valore e non estende il segno. Uno scorrimento a destra non trascina mai giù il bit del segno, quindi `-8 >> 1` restituisce un grande numero positivo invece di -4 — usa `\` ([divisione intera](./arithmeticoperators.md)) quando vuoi dimezzare mantenendo il segno. Uno scorrimento a sinistra può spostare un bit nella posizione del segno e produrre un risultato negativo.
