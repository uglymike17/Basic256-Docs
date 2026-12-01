---
title: "SoundHarmonics"
sidebar_label: "SoundHarmonics"
---

## SoundHarmonics (Istruzione)

### Formato

**soundharmonics** *armonica*, *ampiezza*\
**soundharmonics** [array\[](./arrays.md)\]\
**soundharmonics**

### Descrizione

Aggiunge armonici ai toni generati, mescolando multipli interi della frequenza fondamentale, per un timbro più ricco. Riguarda i toni generati *dopo* la chiamata.

- *armonica* è un intero da 1 in su: 1 è la fondamentale (la nota stessa), 2 è un'ottava sopra, 3 è un'ottava e una quinta, e così via.
- *ampiezza* è la forza relativa di quell'armonica, da 0.0 a 1.0.

La fondamentale (armonica 1) esiste sempre — può avere qualunque ampiezza, anche 0.0. Dare ampiezza 0.0 a qualunque *altra* armonica la rimuove.

**Forma con array** — imposta più armoniche insieme come coppie *armonica, ampiezza*: `h1, a1, h2, a2, ...` (una sola riga, o un array a due colonne).

**Senza argomenti** — cancella tutte le armoniche aggiunte, tornando alla semplice fondamentale.

### Esempio

    soundharmonics 2, 0.5       # aggiunge l'ottava a metà forza
    soundharmonics 3, 0.25      # aggiunge la quinta sopra
    sound 220, 1000
    soundharmonics              # di nuovo un tono puro

    rem lo stesso, impostato tutto insieme
    soundharmonics {2, 0.5, 3, 0.25}
    sound 220, 1000

### Vedi anche

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundWaveform](./soundwaveform.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
