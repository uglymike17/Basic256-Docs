---
title: "Maplist"
sidebar_label: "Maplist"
---

## Lista di map - chiavi e valori

Una lista di map è un insieme di chiavi stringa e dei valori associati. Chiave e valore sono separati da **‘-\>’** e le coppie chiave-valore sono separate da virgole **‘,’**. Ricorda che le map sono ordinate automaticamente per chiave, e una lista di map viene ordinata automaticamente durante l'esecuzione.

Puoi usare le liste di map in molte istruzioni che si aspettano map, e anche per creare una map senza l'istruzione [map](./map.md).

Una lista di map può occupare tutte le righe che servono, una coppia per riga, con un [commento](./rem.md) dentro le graffe. Vedi [Liste](./lists.md).

### Esempio

    inventory = {"apple"->.27,"bananna"->.18,"orange"->.43, "grapefruit"->1.02}
    print "fruit","price"
    foreach f -> p in inventory
        ? f,p
    next

### Cronologia

|         |                 |
|---------|-----------------|
| 2.0.0.0 | Aggiunte le liste di map |
| 2.1.2 | Le liste di map possono essere scritte su più righe, con commenti dentro le graffe |
