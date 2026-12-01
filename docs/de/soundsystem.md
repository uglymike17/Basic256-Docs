---
title: "SoundSystem"
sidebar_label: "SoundSystem"
---

## SoundSystem (Anweisung)

### Format

**soundsystem** *Code*

### Beschreibung

Schickt einen Befehl, der **alle** Klänge und Player auf einmal betrifft. *Code* ist eine ganze Zahl:

| Code | Wirkung |
|------|-------------------------------------------------------------|
| 0 | Alle laufenden Klänge stoppen |
| 1 | Alle mit Code 2 angehaltenen Klänge abspielen / fortsetzen |
| 2 | Alle laufenden Klänge anhalten |
| 3 | Alle Klänge und Player stoppen und löschen |
| 4 | Alle angehaltenen Klänge abspielen / fortsetzen |

Code 3 ist der gründlichste – er gibt jede Klanginstanz und jeden Player frei und damit ihren Speicher.

### Beispiel

    soundsystem 2      # alles anhalten
    pause 1.0
    soundsystem 1      # alles fortsetzen
    # ... beim Beenden ...
    soundsystem 3      # alle Klänge stoppen und freigeben

### Siehe auch

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayerOff](./soundplayeroff.md), [SoundStop](./soundstop.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
