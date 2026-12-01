---
title: "SoundState"
sidebar_label: "SoundState"
---

## SoundState (Função)

### Formato

**soundstate** ( *player#* )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve o estado de reprodução de uma instância de som. *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md).

| Valor | Significado |
|-------|-------------------------------|
| 0 | parado (ou acabou de tocar) |
| 1 | a tocar |
| 2 | em pausa |

### Exemplo

    music = soundplayer("song.mp3")
    soundplay music
    while soundstate(music) = 1
        pause 0.1
    endwhile
    print "playback ended"

### Ver também

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
