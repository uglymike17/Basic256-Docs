---
title: "Variabili"
sidebar_label: "Variabili"
---

## Variabili

Puoi pensare a una variabile come a un posto nella memoria del computer in cui conservare delle cose. Ogni variabile ha un nome che deve iniziare con una lettera e può contenere un numero qualsiasi di lettere, cifre e segni di dollaro. I nomi distinguono maiuscole e minuscole: la variabile ’a’ non è la stessa della variabile “A”.\
In BASIC-256 non serve definire una variabile prima di usarla. La variabile viene creata quando le si assegna un valore per la prima volta e mantiene il suo valore finché il programma non termina ([end](./end.md)) o la variabile non viene cancellata con [unassign](./unassign.md).

La parola chiave **let** si può mettere facoltativamente davanti a un'assegnazione, quindi `let a = 99` fa esattamente la stessa cosa di `a = 99`. È accettata per compatibilità con i dialetti BASIC più vecchi e si può usare assegnando a una variabile semplice, a un intero [array](./arrays.md) o a un singolo elemento di array.

### Esempio

|  |  |
|----|----|
| a = 99 | Assegna l'intero 99 alla variabile a |
| nom = “Jim” | Assegna la stringa “Jim” alla variabile nom |
| print “Say hello to ” + nom | Aggiunge la stringa di nom alla stringa “Say hello to ” e mostra il risultato |
| a = a + 1 | Prende il valore di a, gli aggiunge uno e rimette il nuovo valore in a |
| let a = 99 | La parola chiave facoltativa let; identico ad a = 99 |

### Vedi anche

- [Operatori di variabile](./variableoperators.md)

### Cronologia

|           |                             |
|-----------|-----------------------------|
| 1.99.99.8 | La tipizzazione delle variabili è stata rimossa |
