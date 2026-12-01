---
title: "SoundStop"
sidebar_label: "SoundStop"
---

## SoundStop (Anweisung)

### Format

**soundstop** *Player#*

### Beschreibung

Stoppt die Wiedergabe einer Klanginstanz; *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt. Anders als bei [SoundPause](./soundpause.md) bleibt die Wiedergabeposition nicht erhalten – wird die Instanz erneut gespielt, beginnt sie von vorn.

### Beispiel

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundstop music
    soundplay music      # beginnt wieder von vorn

### Siehe auch

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundWait](./soundwait.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
