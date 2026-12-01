---
title: "SoundPlayer"
sidebar_label: "SoundPlayer"
---

## SoundPlayer (Funktion)

### Format

**soundplayer** ( *Dateiname* )\
**soundplayer** ( *URL* )\
**soundplayer** ( *Ressource* )\
**soundplayer** ( [Array\[](./arrays.md)\] )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Baut eine Klanginstanz, **ohne sie zu starten**, und gibt ihre *Player#* zurück. Das ist die Kennung, die du brauchst, wann immer du später einen bestimmten Klang ansprechen willst – [SoundPlay](./soundplay.md), [SoundLength](./soundlength.md), [SoundSeek](./soundseek.md), [SoundPause](./soundpause.md) und die anderen erwarten alle diese ganzzahlige Kennung.

Anders als [SoundPlay](./soundplay.md) mit einem Zeichenketten-Argument (das bei jedem Aufruf eine neue Instanz anlegt) ist ein Player eine einzige, wiederverwendbare Instanz: Starten, Anhalten und Stoppen betreffen immer denselben Klang.

### Beispiel

    music = soundplayer("song.mp3")
    soundplay music         # starten
    pause 2.0
    soundpause music        # anhalten
    pause 1.0
    soundplay music         # an der angehaltenen Stelle fortsetzen
    soundwait music         # auf das Ende warten

### Siehe auch

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
