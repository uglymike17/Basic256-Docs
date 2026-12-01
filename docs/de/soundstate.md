---
title: "SoundState"
sidebar_label: "SoundState"
---

## SoundState (Funktion)

### Format

**soundstate** ( *Player#* )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt den Wiedergabezustand einer Klanginstanz zurück. *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt.

| Wert | Bedeutung |
|-------|-------------------------------|
| 0 | gestoppt (oder fertig gespielt) |
| 1 | spielt |
| 2 | angehalten |

### Beispiel

    music = soundplayer("song.mp3")
    soundplay music
    while soundstate(music) = 1
        pause 0.1
    endwhile
    print "playback ended"

### Siehe auch

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
