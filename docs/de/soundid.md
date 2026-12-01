---
title: "SoundID"
sidebar_label: "SoundID"
---

## SoundID (Funktion)

### Format

**soundid**

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die Kennung des zuletzt gespielten Klangs zurück. Das ist dieselbe Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt; so kannst du aber auch die Kennung eines Klangs festhalten, der mit der einfacheren Anweisung [SoundPlay](./soundplay.md) gestartet wurde, und ihn danach mit [SoundStop](./soundstop.md), [SoundLength](./soundlength.md) und den anderen Funktionen ansprechen, die eine *Player#* erwarten.

### Beispiel

    soundplay "song.mp3"
    music = soundid          # die Kennung dessen festhalten, was gerade gestartet ist
    pause 2.0
    print soundposition(music)
    soundstop music

### Siehe auch

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
