---
title: "SoundPosition"
sidebar_label: "SoundPosition"
---

## SoundPosition (Funktion)

### Format

**soundposition** ( *Player#* )

gibt [Gleitkomma_Ausdruck](./floatexpressions.md) zurück

### Beschreibung

Gibt die aktuelle Wiedergabeposition einer Klanginstanz in Sekunden zurück. *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt.

### Beispiel

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    print "we are " + soundposition(music) + " seconds in"

### Siehe auch

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
