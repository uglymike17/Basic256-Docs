---
title: "SoundWait"
sidebar_label: "SoundWait"
---

## SoundWait (Anweisung)

### Format

**soundwait**\
**soundwait** *Player#*

### Beschreibung

Hält das Programm an, bis der Klang fertig gespielt ist, und hält dabei die Anwendung (und die Ereignisschleife des Tonsystems) am Leben – so hörst du den Klang bis zum Ende.

- **soundwait** ohne Argument wartet auf den zuletzt gespielten Klang.
- **soundwait** *Player#* wartet auf eine bestimmte Klanginstanz; *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt.

Eine Ausweichlösung, die von der Ton-Engine unabhängig ist, ist `pause soundlength`: Sie lässt das Programm für die Länge des Klangs ruhen, während der Player im Hintergrund spielt.

### Beispiel

    soundplay "song.mp3"
    print "waiting for the song to finish..."
    soundwait
    print "done."

### Siehe auch

[Pause](./pause.md), [Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
