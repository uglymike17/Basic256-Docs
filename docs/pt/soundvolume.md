---
title: "SoundVolume"
sidebar_label: "SoundVolume"
---

## SoundVolume (Instrução)

### Formato

**soundvolume** *player#*, *volume*\
**soundvolume** *recurso*, *volume*

### Descrição

Define o volume de um som individual, sem afetar os outros sons nem o volume geral ([Volume](./volume.md)). *volume* vai de 0 (silêncio) a 10 (volume máximo); valores fora desse intervalo são limitados a ele.

- **soundvolume** *player#*, *volume* — define o volume de uma instância de som determinada, em que *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md).
- **soundvolume** *recurso*, *volume* — define o volume predefinido de um recurso carregado com [SoundLoad](./soundload.md); todas as reproduções futuras desse recurso começam com este volume. Se não houver nenhum recurso carregado com esse identificador, é provocado o erro ERROR_SOUNDRESOURCE.

### Exemplo

    quiet$ = soundload("bounce.mp3")
    soundvolume quiet$, 3      # as próximas reproduções deste recurso são baixinhas
    soundplay quiet$

    music = soundplayer("song.mp3")
    soundplay music
    soundvolume music, 8       # só esta instância

### Ver também

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [Volume](./volume.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
