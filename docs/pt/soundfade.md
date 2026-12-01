---
title: "SoundFade"
sidebar_label: "SoundFade"
---

## SoundFade (Instrução)

### Formato

**soundfade** *player#*, *volume*, *segundos*\
**soundfade** *player#*, *volume*, *segundos*, *atraso*\
**soundfade** *recurso*, *volume*, *segundos*, *atraso*

### Descrição

Muda gradualmente o volume de um som até um novo *volume* durante *segundos*, esperando opcionalmente *atraso* segundos antes de a transição começar. *segundos* e *atraso* são ambos em segundos e podem ter frações.

- *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md).
- *recurso* é um identificador de [SoundLoad](./soundload.md); a transição fica agendada e é aplicada da próxima vez que esse recurso for tocado.
- *volume* é o nível pretendido, de 0 (silêncio) a 10 (máximo); valores fora desse intervalo são limitados a ele.

Se *segundos* e *atraso* forem ambos menores do que cerca de 25 ms, a mudança é aplicada logo, exatamente como em [SoundVolume](./soundvolume.md). Na forma com três argumentos, a transição começa sem atraso.

### Exemplo

    music = soundplayer("song.mp3")
    soundvolume music, 0
    soundplay music
    soundfade music, 10, 3.0        # subir até ao máximo em 3 segundos
    # ... mais tarde ...
    soundfade music, 0, 2.0, 5.0    # após 5s, baixar até ao silêncio em 2s

### Ver também

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundLoop](./soundloop.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [Volume](./volume.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
