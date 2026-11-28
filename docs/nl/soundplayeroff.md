---
title: "SoundPlayerOff"
sidebar_label: "SoundPlayerOff"
---

## SoundPlayerOff (Opdracht)

### Formaat

**soundplayeroff** *speler#*\
**soundplayeroff**

### Beschrijving

Maakt van een speler die met [SoundPlayer](./soundplayer.md) gemaakt werd weer een gewoon geluid: hij wordt gestopt en vrijgegeven, zodat hij vanzelf opgeruimd wordt zoals elk geluid dat klaar is, in plaats van bewaard te worden om later opnieuw te gebruiken. *speler#* is het gehele id dat [SoundPlayer](./soundplayer.md) teruggaf; zonder argument wordt het geluid gebruikt dat het laatst gestart werd.

Zo geef je een speler vrij die je niet meer nodig hebt, zonder het hele geluidssysteem stil te leggen (vergelijk met code 3 van [SoundSystem](./soundsystem.md), die alles vrijgeeft).

### Voorbeeld

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundplayeroff music     # stop deze speler en geef hem vrij

### Zie ook

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md), [SoundSystem](./soundsystem.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
