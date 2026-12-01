---
title: "SoundSystem"
sidebar_label: "SoundSystem"
---

## SoundSystem (Istruzione)

### Formato

**soundsystem** *codice*

### Descrizione

Invia un comando che riguarda **tutti** i suoni e i player insieme. *codice* è un intero:

| Codice | Azione |
|------|-------------------------------------------------------------|
| 0 | Ferma tutti i suoni in riproduzione |
| 1 | Suona / riprende tutti i suoni messi in pausa con il codice 2 |
| 2 | Mette in pausa tutti i suoni in riproduzione |
| 3 | Ferma ed elimina tutti i suoni e i player |
| 4 | Suona / riprende tutti i suoni in pausa |

Il codice 3 è il più completo — rilascia ogni istanza di suono e ogni player, liberandone la memoria.

### Esempio

    soundsystem 2      # mette tutto in pausa
    pause 1.0
    soundsystem 1      # riprende tutto
    # ... alla chiusura ...
    soundsystem 3      # ferma e libera tutti i suoni

### Vedi anche

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayerOff](./soundplayeroff.md), [SoundStop](./soundstop.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
