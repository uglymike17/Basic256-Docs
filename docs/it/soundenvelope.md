---
title: "SoundEnvelope"
sidebar_label: "SoundEnvelope"
---

## SoundEnvelope (Istruzione)

### Formato

**soundenvelope** *attacco*, *decadimento*, *sostegno*, *rilascio*\
**soundenvelope** [array\[](./arrays.md)\]\
**soundenvelope**

### Descrizione

Modella il volume dei toni generati lungo la loro durata, invece di suonarli a livello costante. Riguarda i toni generati *dopo* la chiamata.

**Forma a quattro valori (ADSR)** — il classico inviluppo di ampiezza:

- *attacco* — tempo, in millisecondi, per salire dal silenzio all'ampiezza massima.
- *decadimento* — tempo, in millisecondi, per scendere dall'ampiezza massima al livello di sostegno.
- *sostegno* — l'ampiezza mantenuta, da 0.0 a 1.0.
- *rilascio* — tempo, in millisecondi, per sfumare dal livello di sostegno al silenzio alla fine.

**Forma con array** — un inviluppo personalizzato dato come punti alternati *livello, durata*, terminato da un livello e poi da un tempo di rilascio: `livello0, dur0, livello1, dur1, ..., livelloN, rilascio`. I livelli vanno da 0.0 a 1.0 e le durate sono in millisecondi. L'array ha quindi sempre un numero pari di valori, almeno quattro. L'ampiezza varia in linea retta tra un livello e il successivo.

**Senza argomenti** — rimuove l'inviluppo, così i toni tornano a suonare con ampiezza costante.

### Esempio

    soundenvelope 50, 100, 0.6, 200    # attacco 50ms, decadimento 100ms,
                                       # sostegno 0.6, rilascio 200ms
    sound 440, 1000
    soundenvelope                      # di nuovo toni piatti

### Vedi anche

[Sound](./sound.md), [SoundHarmonics](./soundharmonics.md), [SoundWaveform](./soundwaveform.md), [Volume](./volume.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
