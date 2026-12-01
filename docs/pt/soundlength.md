---
title: "SoundLength"
sidebar_label: "SoundLength"
---

## SoundLength (Função)

### Formato

**soundlength**\
**soundlength** ( *player#* )

devolve [expressão_decimal](./floatexpressions.md)

### Descrição

Devolve o comprimento (duração) de um som, em segundos.

- **soundlength** sem argumento devolve o comprimento do último som tocado.
- **soundlength(** *player#* **)** devolve o comprimento de uma instância de som determinada, em que *player#* é o id inteiro devolvido por [SoundPlayer](./soundplayer.md).

Em alguns ficheiros multimédia, a duração pode não estar disponível logo no instante em que a reprodução começa; nesse caso, o interpretador espera um pouco (até dois segundos) que o ficheiro a indique.

### Exemplo

    soundplay "song.mp3"
    print "this song is " + soundlength + " seconds long"

### Ver também

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundWait](./soundwait.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
