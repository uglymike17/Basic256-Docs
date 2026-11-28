---
title: "Framerate"
sidebar_label: "Framerate"
---

## FrameRate (Opdracht)

### Formaat

**framerate** [numerieke_uitdrukking](./numericexpressions.md)\
**framerate** ( [numerieke_uitdrukking](./numericexpressions.md) )

### Beschrijving

Houdt de lus waarin het staat op een vast aantal beelden per seconde.

**framerate** wacht tot het volgende beeld *aan de beurt* is, niet een vaste tijd. De tijd die de lus al aan tekenen besteed heeft, gaat van het wachten af in plaats van erbij te komen; zo krijg je de snelheid die je vraagt, hoe zwaar de tekening ook is en hoe snel de computer ook is. Een programma dat op een snelle computer geschreven is, houdt zijn snelheid op een trage, en loopt alleen trager als één beeld echt langer duurt dan zijn deel van een seconde.

Zet het één keer in de lus, meestal naast [Refresh](./refresh.md):

    fastgraphics
    while true
       clg
       gosub draw
       refresh
       framerate 60
    end while

De eerste **framerate** van een uitvoering wacht niet -- die start de klok. Elke volgende wacht op haar beurt.

Loopt een beeld uit, dat wil zeggen dat het langer duurde dan één gedeeld door de snelheid, dan probeert **framerate** de tijd niet terug te winnen met een reeks korte beelden daarna. Het begint opnieuw te tellen vanaf het moment dat het trage beeld klaar was, dus één zwaar beeld kost één zwaar beeld en niets meer.

**framerate 0** haalt de grens weg en vergeet de tijden, zodat een latere **framerate** *n* vanaf dat moment opnieuw begint. Een snelheid van nul of minder betekent altijd: geen grens.

De snelheid hoeft geen geheel getal te zijn en mag veranderen terwijl het programma loopt. Een snelheid die hoger is dan wat de lus aankan, heeft gewoon geen effect: **framerate** zet een maximum, het kan een trage lus niet snel maken.

Net als bij [Pause](./pause.md) stopt het wachten meteen als je op de knop Stop drukt.

**framerate** is niet alleen voor tekenen. Elke lus die met een vaste snelheid moet lopen -- een poort lezen, een simulatie laten verdergaan, een scherm printen -- kan het gebruiken.

### FrameRate of Pause?

[Pause](./pause.md) wacht **gedurende** een tijd. **framerate** wacht **tot** een moment. In een lus is dat het hele verschil:

    pause 1/60          # de tekening van één beeld PLUS een zestigste seconde
    framerate 60        # een zestigste seconde, de tekening INBEGREPEN

Een lus die eindigt met **pause** 1/60 loopt dus altijd trager dan zestig keer per seconde, en nog trager naarmate de tekening groeit. Gebruik [Pause](./pause.md) als je een vaste tijd wilt wachten, en **framerate** als je wilt dat een lus met een vaste snelheid loopt.

### Voorbeeld

    # zestig beelden aan dertig per seconde horen twee seconden te duren,
    # ook al zit er in elk beeld werk
    framerate 30
    start = msec
    for frame = 1 to 60
       pause 0.005                  # in plaats van het tekenen
       framerate 30
    next frame
    print "60 beelden duurden " + ((msec - start) / 1000) + " seconden"

    start = msec
    for frame = 1 to 60
       pause 0.005
       pause 1 / 30                 # dezelfde lus, maar met pause
    next frame
    print "met pause 1/30: " + ((msec - start) / 1000) + " seconden"

toont iets als

    60 beelden duurden 2.0 seconden
    met pause 1/30: 2.384 seconden

De vijf milliseconden werk in elk beeld gaan van het wachten af in de eerste lus en komen erbij in de tweede.

### Zie ook

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphsize](./graphsize.md), [Msec](./msec.md), [Pause](./pause.md), [Refresh](./refresh.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.2 | Nieuw in deze versie |
