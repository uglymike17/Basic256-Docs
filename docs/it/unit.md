---
title: "Unit"
sidebar_label: "Unit"
---

## Unit (Funzione)

### Formato

**unit** ( [vettore](./arrays.md) )

restituisce un [array](./arrays.md).

### Descrizione

Restituisce lo stesso vettore ridotto a lunghezza uno — una direzione senza la distanza. Ogni elemento del vettore contenuto nell'[array](./arrays.md) viene diviso per la lunghezza del vettore, che è ciò che dà **[norm](./norm.md)**.

La risposta mantiene la forma del vettore ricevuto, e ogni suo elemento è un numero decimale.

È ciò che serve a un programma ogni volta che qualcosa deve muoversi a velocità costante per quanto lontano sia l'obiettivo: **unit** della distanza tra due punti è un passo esattamente di uno verso l'obiettivo, quindi moltiplicarlo per una velocità fa avanzare di quel tanto e non oltre.

**unit** di un vettore senza lunghezza — con tutti gli elementi a zero — è un errore, perché non c'è nessuna direzione da restituire. Dove può succedere, controlla prima la lunghezza con **[norm](./norm.md)**, o intercetta l'errore con [Try](./try.md).

### Esempio

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]
    print norm(u)

    # sposta ball_x, ball_y di tre pixel verso target_x, target_y
    gap = {target_x - ball_x, target_y - ball_y}
    if norm(gap) > 0 then
       step = unit(gap)
       ball_x = ball_x + step[0,0] * 3
       ball_y = ball_y + step[0,1] * 3
    end if

visualizzerà

    0.6,0.8
    1.0

### Errori

| Errore | Causa |
|----|----|
| 136 | Il valore passato non è un array. |
| 139 | A un elemento del vettore non è mai stato dato un valore. |
| 140 | Il vettore non ha lunghezza, quindi non ha direzione. |

### Vedi anche

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Norm](./norm.md), [Try](./try.md), [Vector Operators](./vectoroperators.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.2 | Nuovo in questa versione |
