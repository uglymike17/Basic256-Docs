---
title: "Toestemming voor bestanden en mappen"
sidebar_label: "Toestemming voor bestanden en mappen"
---

## Toestemming voor bestanden en mappen

### Beschrijving

BASIC-256-programma's worden gedeeld, gedownload en doorgegeven, en vaak uitgevoerd door iemand die ze niet geschreven en niet gelezen heeft. Zodat een programma niet stilletjes bestanden elders op de computer kan beschadigen, wissen of lezen, wordt elke opdracht die een bestand of een map noemt, gecontroleerd voordat ze uitgevoerd wordt.

**Een programma mag zijn eigen map vrij gebruiken.** De map waaruit het programma geladen werd, en elke map daaronder, hoort bij het programma. Bestanden maken, lezen, schrijven en wissen gebeurt daar zonder iets te vragen. De meeste programma's komen nooit aan iets anders en merken hier helemaal niets van.

Als je het programma vanuit de IDE uitvoert, is dat de map waarin het programmabestand bewaard is. Voer je het uit vanaf de opdrachtregel, dan is het de map waarin je was toen je BASIC-256 startte.

**Alles buiten die map beslist de gebruiker**, niet het programma.

### Opdrachten die gecontroleerd worden

| Opdracht                                                 | Wat er gecontroleerd wordt                                                       |
|----------------------------------------------------------|----------------------------------------------------------------------------------|
| [Open](./open.md), [Openb](./open.md)                    | het bestand dat geopend wordt                                                    |
| [Kill](./kill.md)                                        | het bestand dat gewist wordt                                                     |
| [MkDir](./mkdir.md)                                      | de map die gemaakt wordt                                                         |
| [ImgSave](./imgsave.md)                                  | het afbeeldingsbestand dat geschreven wordt                                      |
| [DbOpen](./dbopen.md)                                    | het databasebestand dat geopend wordt                                            |
| [DbExecute](./dbexecute.md), [DbOpenSet](./dbopenset.md) | het bestand dat genoemd wordt in een opdracht `ATTACH DATABASE` of `VACUUM INTO` |

### Opdrachten die niet gecontroleerd worden

[Read](./read.md), [Readline](./readline.md), [Readbyte](./readbyte.md),
[Write](./write.md), [Writeline](./writeline.md), [Writebyte](./writebyte.md),
[Seek](./seek.md), [Reset](./reset.md), [Close](./close.md), [Eof](./eof.md) en [Size](./size.md) worden **niet** apart gecontroleerd. Ze werken allemaal op een bestand dat [Open](./open.md) al geopend heeft, en de beslissing werd toen al genomen. Een programma dat tienduizend regels schrijft, krijgt de vraag hoogstens één keer, als het het bestand opent.

[Exists](./exists.md), [Dir](./dir.md), [Currentdir](./currentdir.md) en [Changedir](./changedir.md) lezen of veranderen de inhoud van geen enkel bestand en worden niet gecontroleerd.

### Hoe er om toestemming gevraagd wordt

Als een programma in de IDE buiten zijn map wil, verschijnt er een venster met het volledige pad dat het wil gebruiken, en drie antwoorden. De knoppen staan in het Engels:

| Antwoord                                                   | Betekenis                                                                   |
|------------------------------------------------------------|-----------------------------------------------------------------------------|
| Niet toestaan (*Don't allow*)                              | De opdracht mislukt met een fout. Dit gebeurt ook als je het venster sluit. |
| Eén keer toestaan (*Allow once*)                           | Deze ene opdracht mag doorgaan. De volgende vraagt het opnieuw.             |
| Toestaan zolang het programma loopt (*Allow for this run*) | Er wordt niets meer gevraagd tot het programma stopt.                       |

Er is bewust geen "vraag het me niet meer": het ruimste antwoord stopt als het programma stopt.

Een blijvend antwoord stel je in bij **Voorkeuren**, op het tabblad Geavanceerd, bij *Bestanden buiten de programmamap toestaan*:

| Instelling                      | Betekenis                                                      |
|---------------------------------|----------------------------------------------------------------|
| Niet toestaan                   | Buiten de map gaan mislukt altijd.                             |
| Gebruiker om bevestiging vragen | Het venster hierboven verschijnt. Dit is de standaard.         |
| Toestaan                        | Geen controle; elk bestand op de computer mag gebruikt worden. |

De Voorkeuren kunnen een wachtwoord krijgen, zodat een school of een ouder dit één keer kan instellen en vastzetten.

Voer je het programma uit vanaf de opdrachtregel met `-s` of `--silent`, dan is er niemand om het te vragen, dus een programma dat buiten zijn map wil, wordt geweigerd.

In de versie voor de browser wordt er helemaal niets gecontroleerd. De bestanden die een programma daar ziet, horen alleen bij de browser en bij die pagina, en kunnen de rest van de computer sowieso niet bereiken.

### Goed om te weten

**[Changedir](./changedir.md) verschuift de grens niet.** De map die een programma mag gebruiken, ligt vast als het programma start. `changedir` verandert de werkmap, zodat een gewone bestandsnaam ergens anders gezocht wordt, maar het gebied dat het programma mag gebruiken, gaat niet mee.

**Paden worden uitgerekend voordat ze gecontroleerd worden.** `"../../wages.txt"` wordt omgezet naar het echte bestand dat het noemt, en hetzelfde geldt voor snelkoppelingen en symbolische koppelingen. Een pad dat uit de map omhooggaat en er weer in terugkomt -- bijvoorbeeld `"pictures/../notes.txt"` -- ligt binnen de map en mag.

**Een bestand dat de gebruiker koos, mag al.** Komt een pad terug van [OpenFileDialog of SaveFileDialog](./opensavefiledialog.md), dan heeft de gebruiker dat bestand zelf gekozen, dus er wordt niets meer over gevraagd, ook al ligt het ergens anders op de computer. Zo werkt een programma netjes met een bestand buiten zijn eigen map.

**Geweigerd worden is een fout die een programma kan opvangen.** Het is `ERROR_PERMISSION`, nummer 46, *You do not have permission to use this statement/function*, en de melding noemt het pad. Een programma dat redelijkerwijs "nee" kan krijgen, kan de opdracht in een blok [Try / Catch](./try.md) zetten en verdergaan.

### Databases

[DbOpen](./dbopen.md) wordt gecontroleerd, maar dat geldt alleen voor het eerste bestand. SQLite kan vanuit een verbinding die al open is, nog andere bestanden openen, dus het bestand dat genoemd wordt in `ATTACH DATABASE` of in `VACUUM INTO` wordt op dezelfde manier gecontroleerd. Een tweede database naast het programma koppelen werkt zoals altijd; een database ergens anders koppelen wordt geweigerd.

Twee vormen worden meteen geweigerd in plaats van gecontroleerd, omdat je vooraf niet kan weten wat ze zouden doen: een naam die als `file:`-URI geschreven is, die zijn eigen instellingen meebrengt, en een naam die met een uitdrukking opgebouwd wordt in plaats van als tekst uitgeschreven. `ATTACH DATABASE ':memory:'` heeft geen bestand nodig en mag altijd.

### Mappen verwijderen

Er is geen opdracht `rmdir`. Om een map te verwijderen, gebruik je de opdracht [System](./system.md) om de opdracht uit te voeren die je besturingssysteem daarvoor heeft. Die valt onder de aparte instelling *SYSTEM-opdracht toestaan* in de Voorkeuren en staat standaard uit. Op Windows zit `rmdir` in de opdrachtinterpreter zelf en is het geen apart programma, dus je moet het uitvoeren als `system "cmd /c rmdir myfolder"`.

### Netwerk

[NetListen](./netlisten.md) aanvaardt alleen verbindingen van deze computer, tenzij je dat in de Voorkeuren verandert. Zie die pagina.

### Zie ook

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [System](./system.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Geschiedenis

Ingevoerd na versie 2.2.0.
