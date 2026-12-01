---
title: "SoundWait"
sidebar_label: "SoundWait"
---

## SoundWait (Instrução)

### Formato

**soundwait**\
**soundwait** *player#*

### Descrição

Bloqueia o programa até o som acabar de tocar, mantendo a aplicação (e o ciclo de eventos do sistema de som) ativa — por isso ouve o som até ao fim.

- **soundwait** sem argumento espera pelo último som tocado.
- **soundwait** *player#* espera por uma instância de som determinada, em que *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md).

Uma alternativa que não depende do sistema de som usado é `pause soundlength`, que deixa o programa parado durante a duração do som enquanto o player o toca em segundo plano.

### Exemplo

    soundplay "song.mp3"
    print "waiting for the song to finish..."
    soundwait
    print "done."

### Ver também

[Pause](./pause.md), [Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
