---
title: "SoundSystem"
sidebar_label: "SoundSystem"
---

## SoundSystem (Instrução)

### Formato

**soundsystem** *código*

### Descrição

Envia um comando que afeta **todos** os sons e players de uma vez. *código* é um inteiro:

| Código | Ação |
|------|-------------------------------------------------------------|
| 0 | Parar todos os sons a tocar |
| 1 | Tocar / retomar todos os sons postos em pausa com o código 2 |
| 2 | Pôr em pausa todos os sons a tocar |
| 3 | Parar e apagar todos os sons e players |
| 4 | Tocar / retomar todos os sons em pausa |

O código 3 é o mais completo — liberta todas as instâncias de som e todos os players, libertando a memória que ocupam.

### Exemplo

    soundsystem 2      # pôr tudo em pausa
    pause 1.0
    soundsystem 1      # retomar tudo
    # ... ao terminar ...
    soundsystem 3      # parar e libertar todos os sons

### Ver também

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayerOff](./soundplayeroff.md), [SoundStop](./soundstop.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
