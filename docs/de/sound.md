---
title: "Sound"
sidebar_label: "Sound"
---

## Sound (Anweisung)

### Format

**sound** *Frequenz*, *Dauer*\
**sound** ( *Frequenz*, *Dauer* )\
**sound** [Array\[](./arrays.md)\]\
**sound** ( [Array\[](./arrays.md)\] )\
**sound** [{ Frequenz1, Dauer1, Frequenz2, Dauer2, ... }](./lists.md)\
**sound** *Dateiname*\
**sound** *URL*\
**sound** *Ressource*\
**sound** *Player#*

#### Mehrstimmige Klänge

**sound** [Array\[,](./arrays.md)\]\
**sound** ( [Array\[,](./arrays.md)\] )\
**sound** [{ { Frequenz1, Dauer1 }, { Frequenz2, Dauer2 }, ... }](./lists.md)

### Beschreibung

Spielt einen Klang über die Lautsprecher des Computers. Die Frequenz wird in Hz angegeben, die Dauer in Millisekunden (1000 pro Sekunde). Es kann auch ein Array oder eine Liste mit Frequenzen und Dauern übergeben werden. Das vermeidet Knackgeräusche zwischen den Klängen, wenn mehrere nacheinander ausgegeben werden.

Eindimensionale Arrays und Listen müssen eine gerade Anzahl von Werten haben. Ein zweidimensionales Array darf beliebig viele Zeilen haben, muss aber zwei Spalten haben.

Übergeben werden können auch ein *Dateiname* oder eine *URL* einer Mediendatei, eine *Ressource*-Zeichenkette von [SoundLoad](./soundload.md) oder eine *Player#* von [SoundPlayer](./soundplayer.md). **Sound** ist der blockierende Zwilling von [SoundPlay](./soundplay.md) – dieselben Argumente, aber es wartet, bis die Wiedergabe fertig ist, bevor die nächste Zeile ausgeführt wird.

### Siehe auch

[Say](./say.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md), [Volume](./volume.md)

### Versionsgeschichte

|  |  |
|----|----|
| 0.9.5g | Tonunterstützung für LINUX-Systeme hinzugefügt |
| 0.9.5h | Unter Windows wird jetzt das Standard-Audiogerät verwendet |
| 1.99.99.55 | Unterstützung für zweidimensionale Listen hinzugefügt |
| 1.99.99.72 | Mehrstimmige Klänge hinzugefügt; das \[\] bei Array-Variablen ist jetzt erforderlich |
