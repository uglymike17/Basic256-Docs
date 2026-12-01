---
title: "Hsv"
sidebar_label: "Hsv"
---

## Hsv (Funzione)

### Formato

**hsv** ( [tonalità](./numericexpressions.md), [saturazione](./numericexpressions.md), [valore](./numericexpressions.md) )\
**hsv** ( [tonalità](./numericexpressions.md), [saturazione](./numericexpressions.md), [valore](./numericexpressions.md), [alfa](./numericexpressions.md) )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce il valore ARGB di un colore descritto dalla sua tonalità, saturazione e valore, invece che da quanto rosso, verde e blu contiene. Il numero restituito è lo stesso tipo di colore che dà [Rgb](./rgb.md), quindi può essere usato ovunque si usi un colore: in [Color](./color.md), [Clg](./clg.md), [ImageNew](./imagenew.md) e nelle altre.

- **tonalità** è la posizione sulla ruota dei colori, in gradi da 0 a 360: 0 è rosso, 60 giallo, 120 verde, 180 ciano, 240 blu, 300 magenta, e 360 è di nuovo rosso.
- **saturazione** è quanto è intenso il colore, da 0 a 100: 0 è un grigio e 100 è il colore puro.
- **valore** è quanto è luminoso, da 0 a 100: 0 è nero qualunque siano tonalità e saturazione, e 100 è la massima luminosità del colore.
- **alfa** è quanto è opaco, da 0 (del tutto trasparente) a 100 (del tutto opaco). Se viene omesso si usa 100.

Tutti e quattro possono essere frazioni, quindi una tonalità può girare intorno alla ruota a piccoli passi senza salti. Un valore fuori dal suo intervallo provoca l'errore 141.

HSV è il più comodo dei due quando un programma vuole muoversi tra i colori invece di nominarne uno: contare la tonalità da 0 a 360 attraversa tutto l'arcobaleno con un solo numero, e abbassare il valore scurisce un colore senza cambiare il colore che è.

Nota che qui l'alfa è una percentuale, come gli altri tre, e non va da 0 a 255 come in [Rgb](./rgb.md): **hsv**(0, 100, 100, 50) è lo stesso rosso semitrasparente di **rgb**(255, 0, 0, 128).

### Esempio

    # una ruota dei colori: la tonalità gira intorno al cerchio e la
    # saturazione cresce dal grigio al centro al pieno sul bordo
    fastgraphics
    clg black
    for r = 0 to 240 step 3
       for a = 0 to 359
          color hsv(a, r / 240 * 100, 100)
          circle 250 + r * cos(radians(a)), 250 - r * sin(radians(a)), 3
       next a
    next r
    refresh

disegna\
![Hsv](@site/static/img/wiki/hsv.png)

### Vedi anche

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3.0 | Nuovo in questa versione |
