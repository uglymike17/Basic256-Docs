---
title: "SoundLoop"
sidebar_label: "SoundLoop"
---

## SoundLoop (Anweisung)

### Format

**soundloop** *Player#*, *Anzahl*\
**soundloop** *Ressource*, *Anzahl*\
**soundloop** *Anzahl*

### Beschreibung

Legt fest, wie oft ein Klang wiederholt wird.

- **soundloop** *Player#*, *Anzahl* – setzt die Wiederholungsanzahl für eine Klanginstanz; *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt.
- **soundloop** *Ressource*, *Anzahl* – setzt die voreingestellte Wiederholungsanzahl für eine mit [SoundLoad](./soundload.md) geladene Ressource; jede spätere Wiedergabe dieser Ressource verwendet diese Anzahl.
- **soundloop** *Anzahl* – gilt für den zuletzt gespielten Klang.

Eine *Anzahl* von 1 spielt den Klang einmal (die Voreinstellung), 2 spielt ihn zweimal und so weiter. Eine Anzahl von **0 wiederholt den Klang endlos**, bis er mit [SoundStop](./soundstop.md) angehalten wird.

Setze die Wiederholungsanzahl, bevor die Wiedergabe beginnt (bzw. bei einer Ressource, bevor sie gespielt wird).

### Beispiel

    beat = soundplayer("drum.wav")
    soundloop beat, 0        # endlos wiederholen
    soundplay beat
    pause 10.0
    soundstop beat

### Siehe auch

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
