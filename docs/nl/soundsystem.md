---
title: "SoundSystem"
sidebar_label: "SoundSystem"
---

## SoundSystem (Opdracht)

### Formaat

**soundsystem** *code*

### Beschrijving

Stuurt een opdracht die **alle** geluiden en spelers tegelijk beïnvloedt. *code* is een geheel getal:

| Code | Actie                                                       |
|------|-------------------------------------------------------------|
| 0    | Stop alle geluiden die spelen                               |
| 1    | Speel alle geluiden verder die met code 2 gepauzeerd werden |
| 2    | Pauzeer alle geluiden die spelen                            |
| 3    | Stop en verwijder alle geluiden en spelers                  |
| 4    | Speel alle gepauzeerde geluiden verder                      |

Code 3 is de grondigste — die geeft elk geluid en elke speler vrij, zodat hun geheugen vrijkomt.

### Voorbeeld

    soundsystem 2      # pauzeer alles
    pause 1.0
    soundsystem 1      # speel alles verder
    # ... on shutdown ...
    soundsystem 3      # stop alle geluiden en geef ze vrij

### Zie ook

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayerOff](./soundplayeroff.md), [SoundStop](./soundstop.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
