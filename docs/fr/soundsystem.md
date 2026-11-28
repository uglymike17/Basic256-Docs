---
title: "SoundSystem"
sidebar_label: "SoundSystem"
---

## SoundSystem (Instruction)

### Format

**soundsystem** *code*

### Description

Envoie une commande qui agit sur **tous** les sons et lecteurs à la fois. *code* est un entier :

| Code | Action |
|------|-------------------------------------------------------------|
| 0 | Arrête tous les sons en cours de lecture |
| 1 | Joue / relance tous les sons mis en pause avec le code 2 |
| 2 | Met en pause tous les sons en cours de lecture |
| 3 | Arrête et supprime tous les sons et lecteurs |
| 4 | Joue / relance tous les sons en pause |

Le code 3 est le plus complet — il libère toutes les instances de son et tous les lecteurs, ainsi que leur mémoire.

### Exemple

    soundsystem 2      # met tout en pause
    pause 1.0
    soundsystem 1      # relance tout
    # ... à la fermeture ...
    soundsystem 3      # arrête et libère tous les sons

### Voir Aussi

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayerOff](./soundplayeroff.md), [SoundStop](./soundstop.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
