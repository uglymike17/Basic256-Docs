---
title: "SoundPlayer"
sidebar_label: "SoundPlayer"
---

## SoundPlayer (Função)

### Formato

**soundplayer** ( *nome_do_ficheiro* )\
**soundplayer** ( *url* )\
**soundplayer** ( *recurso* )\
**soundplayer** ( [array\[](./arrays.md)\] )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Constrói uma instância de som **sem a começar a tocar** e devolve o seu *player#*. É este o id de que precisa sempre que quiser controlar mais tarde um som determinado — [SoundPlay](./soundplay.md), [SoundLength](./soundlength.md), [SoundSeek](./soundseek.md), [SoundPause](./soundpause.md) e companhia recebem todos este id inteiro.

Ao contrário de [SoundPlay](./soundplay.md) com um argumento string (que cria uma instância nova em cada chamada), um player é uma única instância reutilizável: começá-lo, pô-lo em pausa e pará-lo atua sempre sobre o mesmo som.

### Exemplo

    music = soundplayer("song.mp3")
    soundplay music         # começar
    pause 2.0
    soundpause music        # pôr em pausa
    pause 1.0
    soundplay music         # continuar de onde ficou
    soundwait music         # esperar pelo fim

### Ver também

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
