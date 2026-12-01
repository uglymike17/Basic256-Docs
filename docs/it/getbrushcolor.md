---
title: "Getbrushcolor"
sidebar_label: "Getbrushcolor"
---

## GetBrushColor (Funzione)

### Formato

getbrushcolor\
getbrushcolor()

restituisce [espressione_rgb](./rgb.md)

### Descrizione

Restituisce il valore ARGB del colore corrente del pennello di disegno (l'ultimo impostato con l'istruzione color). L'ARGB si calcola con la formula ( (a \* 256 + r) \* 256 + g) \* 256 + b, dove alfa, rosso, verde e blu sono compresi tra 0 e 255. Un colore con alfa 128 o più, il che include tutti i colori pieni, risulta un numero negativo, come accade con [Rgb](./rgb.md), quindi il valore può essere ridato direttamente a [Color](./color.md). Se il pennello è stato impostato a CLEAR, viene restituito 0. Un programma parte con un pennello nero, -16777216.

### Esempio

    color red, blue
    print getbrushcolor

visualizzerà

    -16776961

### Vedi anche

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.28 | Nuovo in questa versione |
