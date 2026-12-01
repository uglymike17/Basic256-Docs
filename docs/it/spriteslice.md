---
title: "Spriteslice"
sidebar_label: "Spriteslice"
---

## Spriteslice (Istruzione)

### Formato

**spriteslice** *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md)\
**spriteslice** ( *numero_sprite*, [posizione_x](./numericexpressions.md), [posizione_y](./numericexpressions.md), [larghezza](./numericexpressions.md), [altezza](./numericexpressions.md) )

### Descrizione

Copia la regione rettangolare dello schermo con l'angolo in alto a sinistra in [posizione_x](./numericexpressions.md) e [posizione_y](./numericexpressions.md), dell'[altezza](./numericexpressions.md) e della [larghezza](./numericexpressions.md) indicate, e ne crea uno sprite. Lo sprite sarà attivo e spostabile ma non visibile finché non viene eseguita l'istruzione Spriteshow. Si consiglia di eseguire il comando [Clg](./clg.md) prima di disegnare e ritagliare lo sprite. Tutti i pixel non dipinti saranno trasparenti quando lo sprite viene disegnato sullo schermo. I pixel trasparenti si possono ottenere anche disegnando con il colore CLEAR.

### Vedi anche

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.6o | Nuovo in questa versione |
