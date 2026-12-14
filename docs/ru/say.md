---
title: "Say"
sidebar_label: "Say"
---

## Say (Оператор)

### Формат

**say** *выражение*\
**say** ( *выражение* )

### Описание

Произносит *выражение* вслух с помощью системного синтезатора речи (TTS). В Windows используется текущий голос SAPI по умолчанию; в Linux должна быть установлена библиотека синтеза речи, например eSpeak или Flite. Числовое *выражение* произносится словами (например, `3 + 7` произносится как «ten»). Оператор ждёт, пока фраза не будет произнесена до конца, и только потом программа продолжается.

### Пример

    say "Hello, world."
    say 3 + 7            # произносит "ten"

### См. также

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### История

|        |                |
|--------|----------------|
| 0.9.4  | Новое в этой версии |
