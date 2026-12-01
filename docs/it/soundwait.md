---
title: "SoundWait"
sidebar_label: "SoundWait"
---

## SoundWait (Istruzione)

### Formato

**soundwait**\
**soundwait** *player#*

### Descrizione

Blocca il programma finché il suono non ha finito di suonare, mantenendo attiva l'applicazione (e il ciclo di eventi del sistema audio) — così senti il suono fino alla fine.

- **soundwait** senza argomento aspetta l'ultimo suono suonato.
- **soundwait** *player#* aspetta una specifica istanza di suono, dove *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md).

Un'alternativa che non dipende dal sistema audio è `pause soundlength`, che ferma il programma per la durata del brano mentre il player lo riproduce in sottofondo.

### Esempio

    soundplay "song.mp3"
    print "waiting for the song to finish..."
    soundwait
    print "done."

### Vedi anche

[Pause](./pause.md), [Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
