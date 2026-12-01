---
title: "SoundLoad"
sidebar_label: "SoundLoad"
---

## SoundLoad (Funzione)

### Formato

**soundload** ( *nome_file* )\
**soundload** ( *url* )\
**soundload** ( *frequenza*, *durata* )\
**soundload** ( [array\[](./arrays.md)\] )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Crea in anticipo una risorsa sonora riutilizzabile, senza suonarla. Il file viene letto per intero in memoria (o l'URL viene scaricato) **una volta**, i byte vengono memorizzati sotto un identificatore, e quell'identificatore viene restituito come stringa. Non viene suonato nulla e non viene creata alcuna istanza di player.

La stringa di risorsa restituita si può passare a [Sound](./sound.md), [SoundPlay](./soundplay.md) o [SoundPlayer](./soundplayer.md), così lo stesso suono non deve essere riletto o riscaricato ogni volta. È lo strumento giusto per un effetto sonoro lanciato di continuo in un ciclo di gioco, o per un URL che non vuoi scaricare di nuovo. Il costo è che i byte restano in memoria.

- **soundload(** *nome_file* **)** — carica da un percorso di file locale.
- **soundload(** *url* **)** — carica da un URL http, https o ftp.
- **soundload(** *frequenza*, *durata* **)** — genera una risorsa di tono (frequenza in Hz, durata in millisecondi). È accettato anche un array di coppie frequenza/durata.

Se il file non può essere trovato o scaricato, viene restituita una stringa vuota e viene provocato ERROR_SOUNDFILE.

### Esempio

    boing$ = soundload("bounce.mp3")
    for n = 1 to 3
        soundplay boing$    # suona direttamente dalla RAM ogni volta
        pause 1.0
    next n

### Vedi anche

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
