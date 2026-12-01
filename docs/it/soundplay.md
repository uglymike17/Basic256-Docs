---
title: "SoundPlay"
sidebar_label: "SoundPlay"
---

## SoundPlay (Istruzione)

### Formato

**soundplay** *nome_file*\
**soundplay** *url*\
**soundplay** *risorsa*\
**soundplay** *player#*\
**soundplay** [array\[](./arrays.md)\]\
**soundplay** [{ frequenza1, durata1, frequenza2, durata2, ... }](./lists.md)

### Descrizione

Crea un'istanza di suono, la avvia e torna subito, senza aspettare che la riproduzione finisca. Accetta quattro tipi diversi di argomento:

1. una stringa *risorsa* da [SoundLoad](./soundload.md) — suona dai byte in memoria
2. un semplice *nome_file* o *url* — il file multimediale viene letto direttamente dal disco o dalla rete
3. un *player#* da [SoundPlayer](./soundplayer.md) — avvia (o riprende, se in pausa) quell'istanza esistente
4. un array o una lista di coppie frequenza/durata — suona toni generati (vedi [Sound](./sound.md))

[Sound](./sound.md) è il gemello bloccante di **soundplay** — stessi argomenti, ma aspetta che la riproduzione finisca prima di eseguire la riga successiva.

**Nota:** ogni **soundplay** con un argomento stringa crea una *nuova* istanza di suono con un nuovo id. Lanciato in un ciclo, le istanze si accumulano — fino a 100, dopo di che viene provocato ERROR_TOOMANYSOUNDS. Suonare tramite un *player#* di [SoundPlayer](./soundplayer.md) riusa invece sempre la stessa istanza.

### Esempio

    res$ = soundload("bounce.mp3")
    soundplay res$          # torna subito
    print "playing..."
    soundwait               # si blocca finché non finisce

### Vedi anche

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
