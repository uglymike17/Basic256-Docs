---
title: "Noise"
sidebar_label: "Noise"
---

## Noise (Funktion)

### Format

**noise** ( [x](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) , [z](./numericexpressions.md) )

### Beschreibung

Gibt einen glatten, reproduzierbaren Wert zwischen -1 und 1 zurück, der aus einem OpenSimplex-Rauschfeld stammt. Mit einer Zahl bekommst du einen Wert entlang einer Linie, mit zweien einen Wert aus einer Ebene und mit dreien einen Wert aus einem Raum.

Noise ist nicht [rand](./rand.md). Rand liefert bei jedem Aufruf einen Wert ohne Zusammenhang zum vorigen und mit Absicht nie zweimal hintereinander denselben. Noise ist eine Landschaft, die schon da ist: Dieselbe Koordinate liefert immer denselben Wert, und benachbarte Koordinaten liefern benachbarte Werte. Genau das macht es nützlich für Gelände, Wolken, Texturen, verschlungene Wege und alles andere, was natürlich statt durcheinandergewürfelt aussehen soll.

Die Schrittweite zwischen den Koordinaten bestimmt, wie schnell sich der Wert ändert. Kleine Schritte wie 0.01 wandern langsam und ergeben breite, sanft gewellte Formen; große Schritte wie 5 landen weit auseinander im Feld und liefern Werte ohne sichtbaren Zusammenhang.

Das Feld wird durch [seed](./seed.md) festgelegt. Mit derselben Zahl als Startwert bekommst du bei jedem Lauf dieselbe Landschaft – genau das, was du willst, solange du noch an einem Programm arbeitest. Ohne seed bekommst du bei jedem Lauf eine andere Landschaft, genau wie bei [rand](./rand.md).

Der Wert nähert sich -1 und 1, ohne sie je ganz zu erreichen, eine kurze Stichprobe deckt also nicht den ganzen Bereich ab. Brauchst du einen Wert von 0 bis 1, nimm `(noise(x)+1)/2`.

Die eindimensionale Form ist nicht das zweidimensionale Feld, gelesen entlang y=0. OpenSimplex hat keine eigene eindimensionale Form, deshalb läuft **noise(x)** auf einer Linie durch die Ebene, die absichtlich schräg zum Raster liegt – entlang einer Achse zu lesen würde das Feld in einem sich wiederholenden Winkel kreuzen, und die Regelmäßigkeit wäre zu sehen.

Die dreidimensionale Form ist für Bilder gedacht, die sich verändern. Zeichne wie gewohnt mit x und y und nimm z als Zeit: Erhöhe z in jedem Bild ein wenig, und jeder Punkt des Bildes ändert sich sanft, sodass Wolken ziehen, Wasser sich kräuselt und Feuer flackert, statt stillzustehen. Das Feld ist so gedreht, dass x und y am besten aussehen; deshalb ist z die Koordinate, die man bewegt. Ein Schnitt bei z = 0 ist ein eigenes Feld, **noise(x, y, 0)** ist also nicht derselbe Wert wie **noise(x, y)**.

### Beispiel

    # eine sanfte Hügellandschaft quer über das Grafikfenster
    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (noise(x * 0.01) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

### Zweites Beispiel

    # dieselbe Koordinate liefert immer denselben Wert
    seed 42
    print noise(3.75)
    print noise(3.75)
    print noise(3.75, 0)

gibt aus

    0.06553833932
    0.06553833932
    -0.84611207247

### Drittes Beispiel – mehr Details mit Oktaven

**noise** liefert eine Oktave: eine glatte Schicht mit einer einzigen Detailstufe. Echte Landschaften haben Details in mehreren Größenordnungen zugleich – breite Hügel, kleinere Kuppen darauf und Unebenheiten auf diesen. Das bekommst du, indem du mehrere Rauschschichten addierst, jede doppelt so fein und halb so stark wie die vorige. Das nennt man fraktale brownsche Bewegung, und es ist eine kurze Schleife, nichts in die Sprache Eingebautes:

    function fbm(x, octaves)
       # Rauschschichten addieren, jede halb so stark und doppelt so detailliert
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
       # durch die Gesamtstärke teilen hält das Ergebnis zwischen -1 und 1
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

Zwei Zahlen bestimmen das Ergebnis. **octaves** ist die Anzahl der Schichten – vier oder fünf reichen meist, und jede weitere Schicht trägt weniger bei als die vorige. Die 0.5 ist die *Persistenz*, wie viel Stärke jede Schicht von der vorigen behält: unter 0.5 ergibt glatte, runde Formen, darüber raue, zerklüftete.

Dieselbe Schleife funktioniert für die zwei- und dreidimensionale Form – nimm `noise(x * frequency, y * frequency)` und reiche jede Koordinate durch.

### Viertes Beispiel – Wolken, die sich bewegen

    # Wolken, die sich ändern, während z weiterläuft, wie die Zeit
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

Ein größerer Schritt für z lässt die Wolken schneller wechseln, ein kleinerer lässt sie langsam ziehen.

### Siehe auch

[Rand](./rand.md), [Seed](./seed.md)

### Versionsgeschichte

|         |                       |
|---------|-----------------------|
| 2.1.2   | Neu in dieser Version |
| 2.3     | Eine dritte Koordinate liest ein dreidimensionales Feld |
