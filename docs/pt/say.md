---
title: "Say"
sidebar_label: "Say"
---

## Say (Instrução)

### Formato

**say** *expressão*\
**say** ( *expressão* )

### Descrição

Diz a *expressão* em voz alta com o motor de síntese de voz (TTS) do sistema operativo. No Windows é usada a voz SAPI predefinida; no Linux tem de estar instalada uma biblioteca de voz como o eSpeak ou o Flite. Uma *expressão* numérica é dita por extenso (por exemplo, `3 + 7` é dito como “ten”). A instrução espera que a frase acabe de ser dita antes de o programa continuar. A pronúncia depende da voz instalada, que muitas vezes é inglesa.

### Exemplo

    say "Hello, world."
    say 3 + 7            # diz “ten”

### Ver também

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.4 | Novo nesta versão |
