---
title: "Wavstate"
sidebar_label: "Wavstate"
---

## WAVstate (Funzione)

**Obsoleta.** Le istruzioni WAV sono obsolete. Eseguirne una stampa un avviso — `WAVPLAY suite is obsolete. Use SOUND/SOUNDPLAY/SOUNDPLAYER instead`. Usa invece [SoundState](./soundstate.md).

### Formato

**wavstate**\
**wavstate** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce lo stato di riproduzione del file audio corrente caricato da [WAVplay](./wavplay.md).

|       |             |
|-------|-------------|
| Stato | Descrizione |
| 0     | Fermo       |
| 1     | In riproduzione |
| 2     | In pausa    |

### Vedi anche

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Cronologia

|         |                 |
|---------|-----------------|
| 1.1.1.3 | Nuovo in questa versione |
