---
title: "Elementi delle map"
sidebar_label: "Elementi delle map"
---

## Elementi delle map

### Formato

**map** \[ [chiave](./stringexpressions.md) \]

### Descrizione

Dopo aver indicato che una variabile è una map, con l'istruzione [Map](./map.md), puoi assegnare e leggere valori della map usando le parentesi quadre con la chiave.

Le chiavi dovrebbero essere valori/espressioni stringa. Se usi un intero o un decimale come chiave, viene convertito in stringa. Le chiavi distinguono maiuscole e minuscole: "Ann" e "ann" sono due chiavi diverse.

Leggere una chiave che non è nella map dà l'errore 126, "Map key has not been assigned a value", come leggere una variabile a cui non è mai stato assegnato un valore (il modo in cui viene segnalato segue la preferenza “Gestione delle variabili non assegnate in esecuzione”). Per sapere se una chiave c'è, usa **in**: *chiave* **in** *map* è vero quando la map ha quella chiave e falso quando non ce l'ha, e non ferma mai il programma. [Assigned](./assigned.md) dà la stessa risposta.

### Esempio

    map ages
    ages["Ann"] = 12
    ages["Cy"] = 9
    if "Bob" in ages then
        print "Bob is " + ages["Bob"]
    else
        print "Bob is not in the map"
    end if
    print "Ann" in ages

mostra

    Bob is not in the map
    1

Prima di BASIC256 2.3.2, anche **in** e **assigned** provocavano l'errore 126 per una chiave mancante.

### Vedi anche

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)
