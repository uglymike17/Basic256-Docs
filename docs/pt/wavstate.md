---
title: "Wavstate"
sidebar_label: "Wavstate"
---

## WAVstate (Função)

**Obsoleta.** As instruções WAV estão obsoletas. Executar uma delas mostra um aviso — `WAVPLAY suite is obsolete. Use SOUND/SOUNDPLAY/SOUNDPLAYER instead`. Use [SoundState](./soundstate.md).

### Formato

**wavstate**\
**wavstate** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve o estado de reprodução do ficheiro de áudio carregado por [WAVplay](./wavplay.md).

|       |             |
|-------|-------------|
| Estado | Descrição  |
| 0     | Parado      |
| 1     | A tocar     |
| 2     | Em pausa    |

### Ver também

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Histórico

|         |                 |
|---------|-----------------|
| 1.1.1.3 | Novo nesta versão |
