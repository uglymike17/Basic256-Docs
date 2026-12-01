---
title: "SoundWaveform"
sidebar_label: "SoundWaveform"
---

## SoundWaveform (Instrução)

### Formato

**soundwaveform** *número*\
**soundwaveform** [array\[](./arrays.md)\]\
**soundwaveform** [array\[](./arrays.md)\], *lógico*

### Descrição

Escolhe a forma da onda usada para gerar os tons de [Sound](./sound.md), [SoundPlay](./soundplay.md) e [SoundLoad](./soundload.md). Afeta os tons gerados *depois* de ser chamada; não tem efeito nos ficheiros multimédia nem nos sons em bruto.

**Formas de onda incluídas** — passe um *número*:

| Número | Forma de onda |
|--------|----------|
| 0 | Sinusoidal (a predefinição) |
| 1 | Quadrada |
| 2 | Triangular |
| 3 | Dente de serra |
| 4 | Impulso |

**Forma de onda personalizada** — passe um array unidimensional que descreve um ciclo completo da onda. Há duas interpretações, escolhidas pelo indicador opcional *lógico* (predefinição: falso / desligado):

- *lógico* desligado — o array é uma lista de valores de amplitude em bruto (cada um de -1.0 a 1.0), distribuídos uniformemente ao longo de um ciclo. Passar exatamente [SoundSampleRate](./soundsamplerate.md) valores define o ciclo amostra a amostra.
- *lógico* ligado — o array é uma lista de pontos *amplitude, comprimento* (`a1, comp1, a2, comp2, ...`); a onda é desenhada com linhas retas entre as amplitudes, dando a cada segmento o seu comprimento relativo.

### Exemplo

    soundwaveform 1        # onda quadrada
    sound 440, 500

    rem triângulo personalizado a partir de pontos (forma lógica)
    soundwaveform {-1, 1, 1, 1, -1, 0}, true
    sound 440, 500

    soundwaveform 0        # de volta à sinusoidal predefinida

### Ver também

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundHarmonics](./soundharmonics.md), [SoundLoadRaw](./soundloadraw.md), [SoundSampleRate](./soundsamplerate.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
