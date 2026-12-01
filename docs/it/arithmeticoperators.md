---
title: "Operatori aritmetici"
sidebar_label: "Operatori aritmetici"
---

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

### Cronologia

|         |                                             |
|---------|---------------------------------------------|
| 2.0.0.0 | Aggiunto l’alias “mod” per il modulo. |
| 2.2 | “mod” può essere scritto con maiuscole o minuscole. |
