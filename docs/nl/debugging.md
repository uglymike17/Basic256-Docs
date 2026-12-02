---
title: "Fouten opsporen in de IDE"
sidebar_label: "Fouten opsporen in de IDE"
---

## Fouten opsporen in de IDE

Doet een programma niet wat je verwacht, dan laat de debugger van de IDE je meekijken terwijl het werkt. Hij voert het programma regel voor regel uit, licht de regel op die als volgende aan de beurt is, en laat elke variabele in de Variabelen Verklikker zien zodra die verandert.

### Het menu Voer Uit

| Opdracht | Toets | Wat het doet |
|------------------------------------|------------|--------------------------------------------------------|
| Voer Uit | F5 | voert het programma gewoon uit |
| Fouten Opsporen | Ctrl+F5 | start het programma in de debugger, stil voor de eerste regel |
| Stap vooruit | F11 | voert één regel uit en stopt weer |
| Stap over | F10 | voert de hele regel uit, met elke GOSUB, subroutine of functie die hij aanroept, en stopt bij de volgende regel |
| Stap uit | Shift+F11 | gaat door tot de GOSUB, subroutine of functie waar het programma in zit is teruggekeerd |
| Voer uit tot | Ctrl+F11 | gaat door tot het volgende onderbrekingspunt |
| Pauzeren | F6 | zet een lopend programma stil bij de eerstvolgende regel die het bereikt |
| Stoppen | Shift+F5 | beëindigt het programma |
| Alle onderbrekingspunten wissen | | haalt alle onderbrekingspunten uit het programma |

Fouten Opsporen, Stap vooruit, Voer uit tot, Pauzeren en Stoppen staan ook op de hoofdwerkbalk. Stap over en Stap uit staan alleen in het menu Voer Uit.

### Onderbrekingspunten

Klik in de grijze strook naast een regelnummer om een onderbrekingspunt te zetten: er verschijnt een rode stip, en **Voer uit tot** stopt vlak voordat die regel wordt uitgevoerd. Klik nog eens op de stip om hem weg te halen. Je kunt onderbrekingspunten zetten voordat je het programma start en terwijl de debugger stilstaat, maar niet tijdens een gewone uitvoering.

### Stap vooruit, Stap over en Stap uit

De drie stapopdrachten verschillen alleen in wat ze doen met een [Gosub](./gosub.md), een aanroep van een subroutine met [Call](./call.md) of een [Function](./function.md):

- **Stap vooruit** gaat erin en stopt bij de eerste regel ervan.
- **Stap over** voert de hele regel uit, met alles wat hij aanroept, en stopt bij de volgende regel.
- **Stap uit** gaat door tot de GOSUB, subroutine of functie waar het programma in zit is teruggekeerd, en stopt weer bij de regel die hem aanriep. Zo zie je wat er met de uitkomst gebeurt. Je kunt hem alleen kiezen als het programma in zo'n aanroep stilstaat.

Zo werkt het: de debugger houdt bij hoe diep het programma in aanroepen zit. Elke GOSUB, elke CALL en elke functieaanroep telt er één bij, en elke RETURN (of END SUBROUTINE, END FUNCTION) haalt er één af; het hoofdprogramma zit op diepte 0. Als je op **Stap over** drukt, onthoudt de debugger op welke diepte hij stilstaat en gaat hij door tot een regel op die diepte of minder. **Stap uit** gaat door tot een regel op een kleinere diepte. Omdat alleen de diepte telt, werkt het ook bij een functie die zichzelf aanroept: Stap over op een regel die hem aanroept, voert alle aanroepen daarbinnen uit, hoeveel het er ook zijn. Stap over op de laatste regel van een functie gaat terug naar de regel die hem aanriep, net als Stap uit.

Allebei stoppen ze onderweg toch bij een onderbrekingspunt of een fout, en ze gaan met de snelheid foutopsporing uit de voorkeuren, net als **Voer uit tot**.

    total = 0
    for i = 1 to 3
       total = total + square(i)
    next i
    print total
    end

    function square(n)
       return n * n
    end function

Start het met **Fouten Opsporen** en druk op **Stap vooruit** tot regel 3 oplicht, en dan nog één keer op **Stap vooruit**: de debugger gaat square in en stopt bij return n * n. Druk op **Stap uit** en hij staat weer op regel 3, waar de uitkomst bij total wordt opgeteld. Druk je op regel 3 in plaats daarvan op **Stap over**, dan loopt square zonder te stoppen en stopt de debugger op regel 4.

### De Variabelen Verklikker

**Bekijken ▸ Variabelen Verklikker Venster** laat hem zien. Elke variabele heeft een rij met drie kolommen:

- **Niveau - Naam**: niveau 0 is het hoofdprogramma. De variabelen van een [Function](./function.md) of [Subroutine](./subroutine.md) hebben niveau 1, die van een functie die van daaruit wordt aangeroepen niveau 2, enzovoort; ze verdwijnen zodra die klaar is.
- **Ty**: **I** geheel getal, **F** kommagetal, **S** tekenreeks, **A** tabel, **M** map, **REF** een variabele die met [Ref](./ref.md) is doorgegeven.
- **Waarde**: een tabel laat zijn grootte zien, zoals [3] of [10,4], en een map hoeveel sleutels hij heeft; klik op het pijltje ervoor om de elementen te zien.

Om het venster snel te houden laat een tabel of map zijn eerste 1000 elementen zien, gevolgd door een rij die zegt hoeveel er nog meer zijn, en een tekenreeks zijn eerste 1000 tekens.

Tijdens een gewone uitvoering wordt het venster niet bijgewerkt. De opdracht [VariableWatch](./variablewatch.md) zet er één variabele in terwijl het programma zonder debugger loopt. Dat is handig in de lus van een spel, waar stap voor stap veel te traag zou zijn.

### Snelheid foutopsporing

**Aanpassen ▸ Voorkeuren** heeft op het tabblad **Gebruiker** een schuifregelaar **Snelheid foutopsporing**. Die bepaalt hoe **Voer uit tot** naar een onderbrekingspunt toe loopt. Overal behalve aan de kant **Snel** licht hij elke regel op terwijl die loopt en wacht hij na elke regel even, zodat je het programma kunt volgen. Aan de kant **Snel** gaat **Voer uit tot** op volle snelheid, en de Variabelen Verklikker wordt bijgewerkt zodra het programma stilstaat. Kies die stand als er voor een onderbrekingspunt veel werk ligt, zoals het tekenen van een fractal.

### Pauzeren

**Pauzeren** zet een lopend programma stil bij de eerstvolgende regel die het bereikt, of het nu met **Voer Uit** of met **Fouten Opsporen** is gestart. Vanaf dan loopt het in de debugger: de Variabelen Verklikker vult zich met alle variabelen, en je kunt stap voor stap verder, onderbrekingspunten zetten, tot een ervan doorlopen of stoppen. Zo vind je het snelst uit waar een programma in een lus blijft hangen.

### Als het programma bij een fout stilstaat

Loopt het programma in de debugger, dan beëindigt een fout het niet meteen. Het programma blijft staan op de regel met de fout, die oplicht, en de statusbalk meldt dat het bij een fout is gestopt. Zo kun je eerst de variabelen bekijken die tot de fout hebben geleid. Druk op **Stoppen** om de uitvoering te beëindigen. Fouten die je opvangt met [Try](./try.md) of [OnError](./onerror.md) worden behandeld zoals altijd, en een gewone uitvoering stopt nog steeds bij een fout.

### Een programma dat de editor verbergt

Een programma kan het Bewerken Venster verbergen met [EditVisible](./editvisible.md) 0. Telkens als de debugger stilstaat, bij een onderbrekingspunt, na een stap, bij een pauze of bij een fout, komt het Bewerken Venster weer tevoorschijn, met de regel waar hij stilstaat in beeld.

### Ingevoegde bestanden

De debugger loopt alleen door het hoofdprogramma. Code uit een bestand dat met [Include](./include.md) is ingevoegd, loopt zonder te stoppen, ook bij zijn onderbrekingspunten, en **Pauzeren** werkt pas als het programma terug is in het hoofdprogramma.

### Voorbeeld

Dit programma zou het gemiddelde van vijf toetscijfers moeten afdrukken, 79.8, maar het drukt 17.6 af:

    scores = {72, 85, 90, 64, 88}
    for i = 0 to 4
       total = 0
       total = total + scores[i]
    next i
    print "Average: " + total / 5

Start het met **Fouten Opsporen** en druk een paar keer op **Stap vooruit** terwijl je total in de Variabelen Verklikker in de gaten houdt. Elke keer dat de lus rondgaat, zet regel 3 total weer op 0. Aan het eind staat er dus alleen het laatste cijfer in, en 88 / 5 is 17.6. Zet total = 0 boven de for en het klopt.

### Zie ook

[Commandline](./commandline.md), [EditVisible](./editvisible.md), [Include](./include.md), [OnError](./onerror.md), [Ref](./ref.md), [Try](./try.md), [VariableWatch](./variablewatch.md)

### Beschikbaarheid

Pauzeren, stoppen bij een fout, Voer uit tot op volle snelheid, het terugkomen van de editor als de debugger stilstaat, Stap over en Stap uit horen bij het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256), en kwamen erbij in BASIC-256 2.3.3.
