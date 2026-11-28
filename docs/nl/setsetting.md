---
title: "Setsetting"
sidebar_label: "Setsetting"
---

## SetSetting (Opdracht)

### Formaat

**setsetting** [program_name](./stringexpressions.md), [setting_key_name](./stringexpressions.md), [tekst_uitdrukking](./stringexpressions.md)\
**setsetting** ( [program_name](./stringexpressions.md), [setting_key_name](./stringexpressions.md), [tekst_uitdrukking](./stringexpressions.md) )

### Beschrijving

Bewaart een [tekst_uitdrukking](./stringexpressions.md) in het register van het systeem (of een andere blijvende opslag). Met de [programmanaam](./stringexpressions.md) en de [naam_van_de_instelling](./stringexpressions.md) worden de instellingen ingedeeld, zodat je ze terugvindt wanneer je ze nodig hebt en een ander programma ze niet per ongeluk verandert.

De bewaarde waarde is ook beschikbaar voor andere BASIC-256-programma's en blijft lange tijd bewaard.

Deze opdracht kan uitgeschakeld zijn, omdat ze een risico kan zijn voor de beveiliging van het systeem. Je stelt dat in de IDE in via het menu Aanpassen\>Voorkeuren.

### Voorbeeld

    setsetting "ditprogramma", "testinstelling", "waarde van de instelling"
    print getsetting("thisprogram", "testsetting")

toont

    value of setting

### Zie ook

[GetSetting](./getsetting.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.6.38 | Nieuw in deze versie |
