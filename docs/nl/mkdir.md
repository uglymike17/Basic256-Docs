---
title: "Mkdir"
sidebar_label: "Mkdir"
---

## MkDir (Opdracht)

### Formaat

**mkdir** [tekst_uitdrukking](./stringexpressions.md)\
**mkdir** ( [tekst_uitdrukking](./stringexpressions.md) )

### Beschrijving

Maakt een map (folder) in de huidige werkmap. Bestaat de map al, dan krijg je geen foutmelding.

### Toestemming

De map die gemaakt wordt, wordt gecontroleerd. Een map binnen de eigen map van het programma
wordt gemaakt zonder iets te vragen; voor een map ergens anders op de computer wordt de
gebruiker om toestemming gevraagd, en de opdracht mislukt met `ERROR_PERMISSION` als die
geweigerd wordt. Zie [Toestemming voor bestanden en mappen](./filepermissions.md).

Er is geen opdracht `rmdir` om een map weer te verwijderen; gebruik daarvoor
[System](./system.md).

### Zie ook

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 2.0.0.12 | Nieuw in deze versie |
