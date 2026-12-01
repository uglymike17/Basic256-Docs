---
title: "Say"
sidebar_label: "Say"
---

## Say (Anweisung)

### Format

**say** *Ausdruck*\
**say** ( *Ausdruck* )

### Beschreibung

Spricht den *Ausdruck* mit der Sprachausgabe (Text-to-Speech, TTS) des Betriebssystems laut aus. Unter Windows wird die aktuelle Standardstimme von SAPI verwendet; unter Linux muss eine Sprachbibliothek wie eSpeak oder Flite installiert sein. Ein numerischer *Ausdruck* wird als Wörter gesprochen (zum Beispiel wird `3 + 7` als „ten“ gesprochen). Die Anweisung wartet, bis der Satz fertig gesprochen ist, bevor das Programm weitermacht.

Welche Sprache die Stimme spricht, hängt von der Stimme ab, die im System eingestellt ist.

### Beispiel

    say "Hello, world."
    say 3 + 7            # spricht „ten“

### Siehe auch

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.4  | Neu in dieser Version |
