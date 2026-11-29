---
title: "Say"
sidebar_label: "Say"
---

## Say (Instrucción)

### Formato

**say** *expresión*\
**say** ( *expresión* )

### Descripción

Lee en voz alta la *expresión* con el motor de síntesis de voz (TTS) del sistema operativo. En Windows se usa la voz SAPI predeterminada; en Linux debe estar instalada una biblioteca de voz como eSpeak o Flite. Una *expresión* numérica se lee como palabras (por ejemplo, `3 + 7` se lee "ten"). La instrucción espera a que se termine de decir la frase antes de que el programa continúe.

### Ejemplo

    say "Hello, world."
    say 3 + 7            # dice "ten"

### Véase también

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.4  | Nuevo en esta versión  |
