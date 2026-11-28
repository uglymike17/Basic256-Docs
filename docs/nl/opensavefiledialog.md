---
title: "Opensavefiledialog"
sidebar_label: "Opensavefiledialog"
---

## OpenFileDialog (Functie) en SaveFileDialog (Functie)

### Formaat

**openfiledialog** ( [vraag](./stringexpressions.md), [pad](./stringexpressions.md), [filter](./stringexpressions.md) )\
**savefiledialog** ( [vraag](./stringexpressions.md), [pad](./stringexpressions.md), [filter](./stringexpressions.md) )\
geeft [bestandsnaam](./stringexpressions.md) terug, of “” als er geen bestand gekozen werd.

### Beschrijving

Toont een venster van het systeem waarin de gebruiker een bestaand bestand kan kiezen (openen/bewaren) of een nieuwe bestandsnaam kan opgeven (bewaren). De functie heeft drie parameters: 1) een vraag die bovenaan in het venster getoond wordt, 2) het pad of de bestandsnaam waar het venster opent, en 3) een string met filters voor bepaalde soorten bestanden.

Is het pad de lege string ’’, dan wordt de huidige map geopend. Filters schrijf je in de vorm “naam (\*.ext \*.ext…)”; wil je meerdere filters, scheid ze dan met twee puntkomma's.

#### - Voorbeeld

    f = openfiledialog("",".","Afbeeldingen (*.png *.xpm *.jpg);;Tekstbestanden (*.txt);;XML-bestanden (*.xml)")
    print f

### Toestemming

Een pad dat een van deze functies teruggeeft, is door de gebruiker gekozen en mag
daarna zonder verdere vraag geopend worden, ook als het buiten de eigen map van het
programma ligt. Zo werkt een programma netjes met een bestand ergens anders op de
computer. Zie [Toestemming voor bestanden en mappen](./filepermissions.md).

### Zie ook

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Nieuw in deze versie

2.0.0.6
