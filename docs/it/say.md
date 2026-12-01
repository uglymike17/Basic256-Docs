---
title: "Say"
sidebar_label: "Say"
---

## Say (Istruzione)

### Formato

**say** *espressione*\
**say** ( *espressione* )

### Descrizione

Pronuncia ad alta voce l'*espressione* con il motore di sintesi vocale (TTS) del sistema operativo. Su Windows viene usata la voce SAPI predefinita; su Linux deve essere installata una libreria vocale come eSpeak o Flite. Un'*espressione* numerica viene pronunciata a parole (per esempio `3 + 7` viene detto “ten”). L'istruzione aspetta che la frase sia stata pronunciata del tutto prima che il programma continui. La pronuncia dipende dalla voce installata, che spesso è inglese.

### Esempio

    say "Hello, world."
    say 3 + 7            # dice “ten”

### Vedi anche

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.4 | Nuovo in questa versione |
