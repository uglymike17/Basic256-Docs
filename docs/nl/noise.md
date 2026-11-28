---
title: "Noise"
sidebar_label: "Noise"
---

## Noise (Functie)

### Formaat

**noise** ( [x](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) , [z](./numericexpressions.md) )

### Beschrijving

Geeft een vloeiende waarde tussen -1 en 1 terug, die altijd hetzelfde is voor dezelfde coördinaat en die uit een OpenSimplex-ruisveld komt. Geef één getal voor een waarde langs een lijn, twee voor een waarde uit een vlak, of drie voor een waarde uit een ruimte.

Noise is niet hetzelfde als [rand](./rand.md). Rand geeft je elke keer een waarde die niets met de vorige te maken heeft, en met opzet nooit twee keer na elkaar dezelfde. Noise is een landschap dat er al ligt: dezelfde coördinaat geeft altijd dezelfde waarde, en coördinaten die dicht bij elkaar liggen, geven waarden die dicht bij elkaar liggen. Daardoor is het handig voor landschappen, wolken, texturen, slingerende paden en alles wat er natuurlijk moet uitzien in plaats van door elkaar gegooid.

De stap die je tussen de coördinaten neemt, bepaalt hoe snel de waarde verandert. Kleine stappen zoals 0.01 dwalen langzaam en geven brede, golvende vormen; grote stappen zoals 5 komen ver uit elkaar in het veld terecht en geven waarden die niets met elkaar te maken lijken te hebben.

Het veld wordt vastgelegd met [seed](./seed.md). Gebruik je telkens hetzelfde getal als seed, dan krijg je bij elke uitvoering hetzelfde landschap, en dat wil je terwijl je nog aan een programma werkt. Zonder seed krijg je bij elke uitvoering een ander landschap, net zoals bij [rand](./rand.md).

De waarde komt dicht bij -1 en 1, maar bereikt ze nooit helemaal, dus een kort stukje zal niet het hele bereik beslaan. Heb je een waarde van 0 tot 1 nodig, gebruik dan `(noise(x)+1)/2`.

De eendimensionale vorm is niet het tweedimensionale veld gelezen langs y=0. OpenSimplex heeft geen eigen eendimensionale vorm, dus **noise(x)** loopt langs een lijn door het vlak die met opzet schuin op het rooster staat — recht langs een as lezen zou het veld steeds onder dezelfde hoek kruisen, en dan zou je de regelmaat zien.

De driedimensionale vorm is voor afbeeldingen die veranderen. Teken zoals gewoonlijk met x en y en gebruik z als tijd: verschuif z bij elk beeld een klein beetje, en elk punt van de afbeelding verandert vloeiend, zodat wolken drijven, water rimpelt en vuur flakkert in plaats van stil te staan. Het veld is zo gedraaid dat x en y er het mooist uitzien, en daarom is z degene die je verschuift. Een doorsnede bij z = 0 is een veld op zich, dus **noise(x, y, 0)** is niet dezelfde waarde als **noise(x, y)**.

### Voorbeeld

    # a rolling landscape drawn across the graphics window
    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (noise(x * 0.01) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

### Voorbeeld twee

    # dezelfde coördinaat geeft altijd dezelfde waarde
    seed 42
    print noise(3.75)
    print noise(3.75)
    print noise(3.75, 0)

toont

    0.06553833932
    0.06553833932
    -0.84611207247

### Voorbeeld drie - meer detail met octaven

**noise** geeft je één octaaf: één vloeiende laag met één niveau van detail. Echte landschappen hebben detail op verschillende schalen tegelijk — brede heuvels, kleinere bulten daarop, en ruwheid daar weer op. Dat krijg je door meerdere lagen ruis bij elkaar op te tellen, elke laag twee keer zo fijn en half zo sterk als de vorige. Dat heet fractale Brownse beweging, en het is een korte lus, niet iets wat in de taal ingebouwd is:

    function fbm(x, octaves)
       # tel lagen ruis op, elke laag half zo sterk en twee keer zo gedetailleerd
       total = 0
       amplitude = 1
       frequency = 1
       maxvalue = 0
       for octave = 1 to octaves
          total = total + noise(x * frequency) * amplitude
          maxvalue = maxvalue + amplitude
          amplitude = amplitude * 0.5
          frequency = frequency * 2
       next octave
       # delen door de totale sterkte houdt het resultaat tussen -1 en 1
       return total / maxvalue
    end function

    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (fbm(x * 0.005, 5) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

Twee getallen bepalen wat je krijgt. **octaves** is het aantal lagen dat je optelt — vier of vijf is meestal genoeg, en elke extra laag voegt minder toe dan de vorige. De 0.5 is de *persistentie*, hoeveel sterkte elke laag houdt van de laag ervoor: lager dan 0.5 geeft vloeiende, ronde vormen, hoger geeft ruwe, grillige vormen.

Dezelfde lus werkt voor de twee- en driedimensionale vorm — gebruik `noise(x * frequency, y * frequency)` en geef elke coördinaat door.

### Voorbeeld vier - wolken die bewegen

    # wolken die veranderen terwijl z verschuift, alsof de tijd voorbijgaat
    seed 7
    graphsize 200, 200
    fastgraphics
    z = 0
    while true
       for y = 0 to graphheight-1 step 4
          for x = 0 to graphwidth-1 step 4
             v = (noise(x * 0.02, y * 0.02, z) + 1) / 2
             color rgb(v * 255, v * 255, 255)
             rect x, y, 4, 4
          next x
       next y
       refresh
       z = z + 0.05
    end while

Een grotere stap voor z laat de wolken sneller veranderen; een kleinere laat ze langzaam drijven.

### Zie ook

[Rand](./rand.md), [Seed](./seed.md)

### Geschiedenis

|       |                                                      |
|-------|------------------------------------------------------|
| 2.1.2 | Nieuw in deze versie                                 |
| 2.3   | Een derde coördinaat leest een driedimensionaal veld |
