---
title: "Lezen en schrijven"
sidebar_label: "Lezen en schrijven"
---

## Lezen en schrijven met bestanden (overzicht)

Als je programma stopt, is alles wat het in zijn variabelen had weg. Wil je iets bewaren, zoals de hoogste score of een lijst met namen, dan schrijf je het in een **bestand**. De volgende keer leest je programma het terug. Op deze pagina vind je alle opdrachten daarvoor. Klik op een naam om de volledige uitleg met een voorbeeld te lezen.

Zo werkt het altijd:

1. **Open** het bestand met [Open](./open.md). Je geeft het een nummer, van 0 tot 7, zodat je tot 8 bestanden tegelijk open kan hebben. Bestaat het bestand nog niet, dan wordt het gemaakt.
2. **Schrijf** erin of **lees** eruit, met dat nummer.
3. **Sluit** het met [Close](./close.md).

### Een voorbeeld

    # schrijven
    open 1, "scores.txt"
    reset 1
    writeline 1, "Anna 12"
    writeline 1, "Bram 9"
    close 1

    # lezen
    open 1, "scores.txt"
    while not eof(1)
       print rtrim(readline(1))
    end while
    close 1

[Reset](./reset.md) maakt het bestand eerst leeg; zonder Reset komt wat je schrijft achteraan erbij. [Readline](./readline.md) geeft de regel terug samen met het einde-van-regelteken; [RTrim](./rtrim.md) haalt dat weg.

### Openen en sluiten

| Opdracht | Wat doet het |
|----|----|
| [Close](./close.md) | Sluit een bestand. |
| [Freefile](./freefile.md) | Geeft een bestandsnummer dat nog vrij is. |
| [Open](./open.md) | Opent een bestand om te lezen en te schrijven (en maakt het als het nog niet bestaat). |
| [Openb](./open.md) | Opent een bestand om er losse bytes in te lezen en te schrijven. |

### Schrijven

| Opdracht | Wat doet het |
|----|----|
| [Reset](./reset.md) | Maakt een open bestand helemaal leeg. Let op: wat erin stond, is weg! |
| [Write](./write.md) | Schrijft tekst achteraan in het bestand. |
| [Writebyte](./writebyte.md) | Schrijft één byte (een getal van 0 tot 255). |
| [Writeline](./writeline.md) | Schrijft tekst en begint daarna een nieuwe regel. |

### Lezen

| Opdracht | Wat doet het |
|----|----|
| [Eof](./eof.md) | Zijn we aan het einde van het bestand? |
| [Read](./read.md) | Leest het volgende woord (tot een spatie, tab of nieuwe regel). |
| [Readbyte](./readbyte.md) | Leest één byte. |
| [Readline](./readline.md) | Leest de volgende regel. |
| [Seek](./seek.md) | Springt naar een plaats in het bestand. |
| [Size](./size.md) | Hoe groot is het bestand, in bytes? |

### Bestanden en mappen

| Opdracht | Wat doet het |
|----|----|
| [Changedir](./changedir.md) | Verandert de werkmap. |
| [Currentdir](./currentdir.md) | Wat is de werkmap? |
| [Dir](./dir.md) | Welke bestanden en mappen zitten in een map? |
| [Exists](./exists.md) | Bestaat dit bestand? |
| [Kill](./kill.md) | Wist een bestand. Let op: het komt niet in de prullenbak! |
| [mkdir](./mkdir.md) | Maakt een nieuwe map. |

### De gebruiker laten kiezen

| Opdracht | Wat doet het |
|----|----|
| [OpenFileDialog](./opensavefiledialog.md) | Toont het gewone venster om een bestand te kiezen om te openen. |
| [SaveFileDialog](./opensavefiledialog.md) | Toont het gewone venster om een plaats en naam te kiezen om te bewaren. |

### De seriële poort

| Opdracht | Wat doet het |
|----|----|
| [OpenSerial](./openserial.md) | Opent een seriële poort, bijvoorbeeld naar een Arduino. Daarna lees en schrijf je ermee zoals met een bestand. |

### Waar mag je programma schrijven?

BASIC-256-programma's worden gedeeld en gedownload, en vaak uitgevoerd door iemand die ze niet zelf geschreven heeft. Daarom mag een programma niet zomaar overal op de computer bestanden maken, veranderen of wissen. De regels:

- **In zijn eigen map mag een programma alles.** De map waarin het programma bewaard is, en alle mappen daaronder, horen bij het programma. Daar mag het bestanden maken, lezen, schrijven en wissen zonder iets te vragen. De meeste programma's merken dus niets van deze regels.
- **Buiten die map beslist de gebruiker.** Wil het programma een bestand ergens anders gebruiken, dan toont BASIC-256 een venster met het volledige pad. De gebruiker kiest dan *Don't allow* (niet toestaan), *Allow once* (één keer toestaan) of *Allow for this run* (toestaan tot het programma stopt).
- **Er wordt gecontroleerd als je het bestand opent**, niet bij elke Write. Een programma dat duizend regels schrijft, krijgt de vraag dus hoogstens één keer. Ook [Kill](./kill.md), [mkdir](./mkdir.md), [Imgsave](./imgsave.md) en [DbOpen](./dbopen.md) worden gecontroleerd.
- **[Changedir](./changedir.md) verschuift de grens niet.** De map die het programma mag gebruiken, ligt vast als het programma start.
- **Een bestand dat de gebruiker zelf koos, mag altijd.** Komt het pad uit [OpenFileDialog of SaveFileDialog](./opensavefiledialog.md), dan wordt er niets meer gevraagd, ook al ligt het bestand ergens anders. Dat is de nette manier om buiten de eigen map te schrijven.
- **Een weigering is een fout die je kan opvangen.** Het is fout 46 (`ERROR_PERMISSION`). Zet de opdracht in een blok [Try / Catch](./try.md) als je programma een "nee" moet kunnen verwerken.
- **Er is geen opdracht om een map te wissen.** Een map maken kan wel, met [mkdir](./mkdir.md).
- In **Voorkeuren**, op het tabblad Geavanceerd, kan je kiezen of BASIC-256 het vraagt, het altijd weigert of het altijd toestaat. Start je een programma met `-s` (stil), dan is er niemand om het te vragen en wordt het geweigerd.
- In de **browserversie** wordt niets gevraagd: de bestanden daar horen alleen bij de browser en kunnen de rest van de computer niet bereiken.

Alles daarover in detail lees je op de pagina [Toestemming voor bestanden en mappen](./filepermissions.md).

------------------------------------------------------------------------

[Begin](./start.md)
