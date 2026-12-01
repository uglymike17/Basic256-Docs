---
title: "SoundPlay"
sidebar_label: "SoundPlay"
---

## SoundPlay (Anweisung)

### Format

**soundplay** *Dateiname*\
**soundplay** *URL*\
**soundplay** *Ressource*\
**soundplay** *Player#*\
**soundplay** [Array\[](./arrays.md)\]\
**soundplay** [{ Frequenz1, Dauer1, Frequenz2, Dauer2, ... }](./lists.md)

### Beschreibung

Legt eine Klanginstanz an, startet sie und kehrt sofort zurück, ohne auf das Ende der Wiedergabe zu warten. Vier Arten von Argumenten werden angenommen:

1. eine *Ressource*-Zeichenkette von [SoundLoad](./soundload.md) – spielt aus den Bytes im Speicher
2. ein einfacher *Dateiname* oder eine *URL* – das Medium wird direkt von der Festplatte oder aus dem Netz gelesen
3. eine *Player#* von [SoundPlayer](./soundplayer.md) – startet diese vorhandene Instanz (oder setzt sie fort, wenn sie angehalten ist)
4. ein Array oder eine Liste aus Paaren von Frequenz und Dauer – spielt erzeugte Töne (siehe [Sound](./sound.md))

[Sound](./sound.md) ist der blockierende Zwilling von **soundplay** – dieselben Argumente, aber es wartet, bis die Wiedergabe fertig ist, bevor die nächste Zeile ausgeführt wird.

**Hinweis:** Jedes **soundplay** mit einem Zeichenketten-Argument legt eine *neue* Klanginstanz mit einer neuen Kennung an. Ruft man es in einer Schleife auf, häufen sich die Instanzen – bis zu 100, danach wird ERROR_TOOMANYSOUNDS ausgelöst. Die Wiedergabe über eine *Player#* von [SoundPlayer](./soundplayer.md) verwendet dagegen immer dieselbe Instanz.

### Beispiel

    res$ = soundload("bounce.mp3")
    soundplay res$          # kehrt sofort zurück
    print "playing..."
    soundwait               # warten, bis es fertig ist

### Siehe auch

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
