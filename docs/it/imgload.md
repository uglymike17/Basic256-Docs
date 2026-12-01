---
title: "Imgload"
sidebar_label: "Imgload"
---

## Imgload (Istruzione)

### Formato

**imgload** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [nome_file](./stringexpressions.md)\
**imgload** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [nome_file](./stringexpressions.md) )\
**imgload** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [nome_file](./stringexpressions.md)\
**imgload** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [nome_file](./stringexpressions.md) )\
**imgload** [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md), [nome_file](./stringexpressions.md)\
**imgload** ( [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [espressione_scala](./floatexpressions.md), [espressione_rotazione](./floatexpressions.md), [nome_file](./stringexpressions.md) )\

### Descrizione

Carica un'immagine o una foto da un file e la dipinge nella finestra grafica.\
I parametri [posizione_x](./numericexpressions.md) e [posizione_y](./numericexpressions.md) indicano la posizione sullo schermo del CENTRO dell'immagine caricata. Questo comportamento è diverso da quello di tutte le altre istruzioni grafiche. Anche l'asse di rotazione è questo punto CENTRALE.\
L'istruzione Imgload legge i formati di immagine più comuni, tra cui: BMP (Windows Bitmap), GIF (Graphic Interchange Format), JPG/JPEG (Joint Photographic Experts Group) e PNG (Portable Network Graphics).\
Facoltativamente ridimensiona l'immagine caricata secondo la scala indicata (1 = dimensione normale). Può anche, facoltativamente, ruotare l'immagine di un certo angolo attorno al suo centro (in senso orario, in radianti).

Le coordinate possono essere numeri interi o frazioni. Sono misurate in pixel, a meno che non sia stata impostata una [Window](./window.md); in quel caso usano le unità definite da quella finestra.

L'immagine in sé è sempre misurata in pixel. Una finestra ne posiziona il centro ma non la rende più grande o più piccola, così come non tocca [PenWidth](./penwidth.md) e [Font](./font.md). Usa l'argomento della scala qui sopra per cambiare la dimensione con cui l'immagine viene dipinta.

### Vedi anche

[Font](./font.md), [Imgload](./imgload.md), [Imgsave](./imgsave.md), [PenWidth](./penwidth.md), [Window](./window.md)

### Cronologia

|        |                                                       |
|--------|-------------------------------------------------------|
| 0.9.6l | Nuovo in questa versione |
| 2.3 | Il centro può essere indicato in unità di [Window](./window.md) |
