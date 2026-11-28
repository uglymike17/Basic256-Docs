---
title: "Lijsten"
sidebar_label: "Lijsten"
---

## Lijsten - waarden in 1 en 2 dimensies

Een lijst is ofwel een eendimensionale reeks waarden, gescheiden door komma's en tussen accolades { }, ofwel een lijst van lijsten met gegevens in twee dimensies. Je kan lijsten gebruiken in veel opdrachten die een tabel verwachten, en je kan er tabellen mee maken zonder de opdracht dim.

Ook de functies [Explode](./explode.md) en [Explodex](./explodex.md) geven een lijst terug, die je overal kan gebruiken waar lijsten toegelaten zijn.

### Voorbeeld

    words = {"how","now","brown","cow"}
    for n = 0 to words[?]-1
     print words[n]
    next n

    sound {{200,200},{400,300},{200,200}}

### Een lijst over meerdere regels schrijven

Een lijst mag over zoveel regels lopen als nodig is om ze goed leesbaar te maken. Binnen de accolades { } eindigt het einde van een regel de opdracht niet, dus je kan de rijen van een tweedimensionale lijst elk op een eigen regel zetten. De accolades zelf mogen op een eigen regel staan, en lege regels tussen de rijen worden overgeslagen.

    level = {{1,1,1,1,1},
             {1,0,0,0,1},
             {1,0,2,0,1},
             {1,1,1,1,1}}

Je kan ook een [opmerking](./rem.md) tussen de accolades zetten, zodat je bij de rijen uitleg kan schrijven terwijl je ze opbouwt.

    grid = {              # de eerste zes gehele getallen
       # de bovenste rij
       {1,2,3},
       # en de onderste rij
       {4,5,6}
    }

Hetzelfde geldt voor een [maplijst](./maplist.md).

### Geschiedenis

|            |                                                                                                                   |
|------------|-------------------------------------------------------------------------------------------------------------------|
| 1.99.99.55 | Tweedimensionale lijsten toegevoegd                                                                               |
| 2.0.0.0    | Verschil tussen een lijst met waarden (tabel) en een [maplijst - sleutels en waarden](./maplist.md) verduidelijkt |
| 2.1.2      | Lijsten mogen over meerdere regels lopen, met opmerkingen tussen de accolades                                     |
