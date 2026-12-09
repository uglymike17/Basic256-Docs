---
title: "Grafische functies"
sidebar_label: "Grafische functies"
---

## Grafische functies (overzicht)

BASIC-256 heeft naast het tekstvenster ook een **grafisch venster**: een tekenblad waarop je programma cirkels, lijnen, tekst, afbeeldingen en bewegende figuren (sprites) kan tekenen. Op deze pagina vind je alle opdrachten en functies daarvoor, gegroepeerd per onderwerp. Klik op een naam om de volledige uitleg met een voorbeeld te lezen.

Een paar dingen om te weten voor je begint:

- Elke plaats in het venster heeft een **x** (hoe ver naar rechts) en een **y** (hoe ver naar beneden). De hoek linksboven is (0, 0). Met [Window](./window.md) kan je zelf andere coördinaten kiezen.
- Er is een **potlood** voor de lijnen en randen en een **penseel** om figuren op te vullen. [Color](./color.md) kiest hun kleuren, [PenWidth](./penwidth.md) hoe dik het potlood is.
- Teken je veel na elkaar, zoals bij een animatie, gebruik dan [FastGraphics](./fastgraphics.md) en [Refresh](./refresh.md). Zo zie je alleen de afgewerkte tekening, zonder flikkeren.

### Kleuren

| Opdracht | Wat doet het |
|----|----|
| [Color](./color.md) | Kiest de kleur van het potlood en het penseel. |
| [GetBrushColor](./getbrushcolor.md) | Welke kleur heeft het penseel nu? |
| [GetColor](./getcolor.md) | Welke kleur heeft het potlood nu? |
| [Hsv](./hsv.md) | Maakt een kleur uit tint, verzadiging en helderheid. Handig om door de regenboog te lopen. |
| [Rgb](./rgb.md) | Maakt een kleur uit rood, groen en blauw (en eventueel doorzichtigheid). |

### Tekenen

| Opdracht | Wat doet het |
|----|----|
| [Arc](./arc.md) | Tekent een boog: een stuk van de rand van een cirkel of ellips. |
| [Chord](./chord.md) | Tekent het stuk van een cirkel of ellips tussen een boog en de rechte lijn die de uiteinden verbindt. |
| [Circle](./circle.md) | Tekent een cirkel rond een middelpunt. |
| [Ellipse](./ellipse.md) | Tekent een ellips (een uitgerekte cirkel). |
| [GetPenWidth](./getpenwidth.md) | Hoe dik is het potlood nu? |
| [Line](./line.md) | Tekent een rechte lijn tussen twee punten. |
| [PenWidth](./penwidth.md) | Kiest hoe dik het potlood tekent. |
| [Pie](./pie.md) | Tekent een taartpunt. |
| [Plot](./plot.md) | Kleurt één pixel. |
| [Poly](./poly.md) | Tekent een veelhoek uit een lijst met punten. |
| [Rect](./rect.md) | Tekent een rechthoek. |
| [Stamp](./stamp.md) | Tekent een veelhoek, en kan hem verschuiven, vergroten en draaien. Zo stempel je dezelfde vorm op veel plaatsen. |

### Tekst in het grafisch venster

| Opdracht | Wat doet het |
|----|----|
| [Font](./font.md) | Kiest het lettertype, de grootte en hoe vet de letters zijn. |
| [Text](./text.md) | Schrijft tekst in het grafisch venster. |
| [TextHeight](./textheight.md) | Hoe hoog is een regel tekst in het huidige lettertype? |
| [TextWidth](./textwidth.md) | Hoe breed wordt een stuk tekst? |

### Het venster besturen

| Opdracht | Wat doet het |
|----|----|
| [Clg](./clg.md) | Maakt het grafisch venster leeg. |
| [FastGraphics](./fastgraphics.md) | Toont nieuwe tekeningen pas bij de volgende [Refresh](./refresh.md). |
| [FrameRate](./framerate.md) | Laat een lus een vast aantal keer per seconde lopen, voor een vloeiende animatie. |
| [Graphheight](./graphheight.md) | Hoe hoog is het grafisch venster? |
| [Graphsize](./graphsize.md) | Kiest hoe groot het grafisch venster is. |
| [GraphToolBarVisible](./graphtoolbarvisible.md) | Toont of verbergt de werkbalk van het grafisch venster. |
| [GraphVisible](./graphvisible.md) | Toont of verbergt het grafisch venster. |
| [Graphwidth](./graphwidth.md) | Hoe breed is het grafisch venster? |
| [Refresh](./refresh.md) | Toont alles wat sinds de vorige keer getekend is. |
| [Window](./window.md) | Geeft het venster coördinaten die je zelf kiest. |

### Afbeeldingsbestanden

| Opdracht | Wat doet het |
|----|----|
| [Imgload](./imgload.md) | Laadt een afbeelding uit een bestand en tekent ze in het venster. |
| [Imgsave](./imgsave.md) | Bewaart wat in het grafisch venster staat als afbeeldingsbestand. |

### Afbeeldingen in het geheugen

Met deze functies houd je afbeeldingen bij in het geheugen, zonder ze meteen te tekenen. Elke afbeelding krijgt een id. Dat geef je mee aan de andere Image-opdrachten.

| Opdracht | Wat doet het |
|----|----|
| [ImageAutoCrop](./imageautocrop.md) | Snijdt een effen rand rond een afbeelding weg. |
| [ImageCentered](./imagecentered.md) | Tekent een afbeelding met haar middelpunt op een plaats, eventueel vergroot, gedraaid en doorzichtig. |
| [ImageCopy](./imagecopy.md) | Kopieert een stuk van het grafisch venster naar het geheugen. |
| [ImageCrop](./imagecrop.md) | Houdt alleen een rechthoekig stuk van een afbeelding over. |
| [ImageDraw](./imagedraw.md) | Tekent een afbeelding uit het geheugen in het venster. |
| [ImageFlip](./imageflip.md) | Spiegelt een afbeelding. |
| [ImageHeight](./imageheight.md) | Hoe hoog is een afbeelding? |
| [ImageLoad](./imageload.md) | Laadt een afbeeldingsbestand in het geheugen. |
| [ImageNew](./imagenew.md) | Maakt een nieuwe, lege afbeelding. |
| [ImagePixel](./imagepixel.md) | Welke kleur heeft een pixel van een afbeelding? |
| [ImageResize](./imageresize.md) | Maakt een afbeelding groter of kleiner. |
| [ImageRotate](./imagerotate.md) | Draait een afbeelding. |
| [ImageSetPixel](./imagesetpixel.md) | Geeft een pixel van een afbeelding een kleur. |
| [ImageSmooth](./imagesmooth.md) | Zet het vloeiend vergroten en draaien aan of uit. |
| [ImageTransformed](./imagetransformed.md) | Tekent een afbeelding met haar vier hoeken op vier punten die je kiest, zodat ze scheef of in perspectief staat. |
| [ImageWidth](./imagewidth.md) | Hoe breed is een afbeelding? |
| [Unload](./unload.md) | Ruimt een afbeelding (of geluid) op die je niet meer nodig hebt. |

### Stukken (slices)

| Opdracht | Wat doet het |
|----|----|
| [GetSlice](./getslice.md) | Bewaart een rechthoekig stuk van het venster in een string. |
| [PutSlice](./putslice.md) | Tekent een bewaard stuk terug, op dezelfde of op een andere plaats. |

### Sprites

Een sprite is een figuurtje dat je kan verplaatsen, draaien en vergroten zonder de rest van de tekening te storen. Ideaal voor spelletjes.

| Opdracht | Wat doet het |
|----|----|
| [Spritecollide](./spritecollide.md) | Botsen twee sprites tegen elkaar? |
| [Spritedim](./spritedim.md) | Maakt plaats voor een aantal sprites. |
| [Spriteh](./spriteh.md) | Hoe hoog is de sprite op het scherm? |
| [Spritehide](./spritehide.md) | Verbergt een sprite. |
| [Spriteload](./spriteload.md) | Maakt een sprite van een afbeeldingsbestand. |
| [Spritemove](./spritemove.md) | Schuift een sprite een stuk op. |
| [Spriteo](./spriteo.md) | Hoe doorzichtig is de sprite? |
| [Spriteplace](./spriteplace.md) | Zet een sprite op een plaats. |
| [Spritepoly](./spritepoly.md) | Maakt een sprite van een veelhoek. |
| [Spriter](./spriter.md) | Hoe ver is de sprite gedraaid? |
| [Sprites](./sprites.md) | Hoe groot is de sprite geschaald? |
| [Spriteshow](./spriteshow.md) | Toont een sprite. |
| [Spriteslice](./spriteslice.md) | Maakt een sprite van een stuk van het grafisch venster. |
| [Spritetext](./spritetext.md) | Maakt een sprite met tekst erop. |
| [Spritev](./spritev.md) | Is de sprite zichtbaar? |
| [Spritew](./spritew.md) | Hoe breed is de sprite op het scherm? |
| [Spritex](./spritex.md) | Waar staat het midden van de sprite: x? |
| [Spritey](./spritey.md) | Waar staat het midden van de sprite: y? |

### Andere

| Opdracht | Wat doet het |
|----|----|
| [Pixel](./pixel.md) | Welke kleur heeft een pixel in het grafisch venster? |

### Modules om mee te tekenen

- [GUI-toolkit](./toolkit.md): knoppen, vinkjes, schuifbalken en andere vensteronderdelen, getekend in het grafisch venster.
- [Schildpadgrafiek](./turtle.md): teken met een schildpad die je vooruit laat lopen en laat draaien.

------------------------------------------------------------------------

[Begin](./start.md)
