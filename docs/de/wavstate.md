---
title: "Wavstate"
sidebar_label: "Wavstate"
---

## WAVstate (Funktion)

**Veraltet.** Die WAV-Anweisungen sind veraltet. Wird eine davon ausgeführt, erscheint eine Warnung – `WAVPLAY suite is obsolete. Use SOUND/SOUNDPLAY/SOUNDPLAYER instead`. Verwende stattdessen [SoundState](./soundstate.md).

### Format

**wavstate**\
**wavstate** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt den Wiedergabezustand der aktuell mit [WAVplay](./wavplay.md) geladenen Audiodatei zurück.

|         |              |
|---------|--------------|
| Zustand | Beschreibung |
| 0       | Gestoppt     |
| 1       | Spielt       |
| 2       | Angehalten   |

### Siehe auch

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Versionsgeschichte

|         |                 |
|---------|-----------------|
| 1.1.1.3 | Neu in dieser Version |
