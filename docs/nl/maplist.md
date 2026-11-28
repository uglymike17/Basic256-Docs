---
title: "Maplijsten"
sidebar_label: "Maplijsten"
---

## Maplijsten - sleutels en waarden

Een maplijst is een verzameling string-sleutels met de waarden die erbij horen. Tussen sleutel en waarde staat **‘-\>’** en de paren sleutel-waarde worden gescheiden door komma's **‘,’**. Onthoud dat maps automatisch op hun sleutels gesorteerd worden; ook een maplijst wordt automatisch gesorteerd terwijl het programma loopt.

Je kan maplijsten gebruiken in veel opdrachten die een map verwachten, en je kan er een map mee maken zonder de opdracht [map](./map.md).

Een maplijst mag over zoveel regels lopen als nodig is, één paar per regel, met een [opmerking](./rem.md) tussen de accolades. Zie [Lijsten](./lists.md).

### Voorbeeld

    inventory = {"apple"->.27,"bananna"->.18,"orange"->.43, "grapefruit"->1.02}
    print "fruit","price"
    foreach f -> p in inventory
        ? f,p
    next

### Geschiedenis

|         |                                                                                  |
|---------|----------------------------------------------------------------------------------|
| 2.0.0.0 | Maplijsten toegevoegd                                                            |
| 2.1.2   | Maplijsten mogen over meerdere regels lopen, met opmerkingen tussen de accolades |
