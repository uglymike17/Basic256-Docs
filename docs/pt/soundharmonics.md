---
title: "SoundHarmonics"
sidebar_label: "SoundHarmonics"
---

## SoundHarmonics (Instrução)

### Formato

**soundharmonics** *harmónico*, *amplitude*\
**soundharmonics** [array\[](./arrays.md)\]\
**soundharmonics**

### Descrição

Acrescenta sobretons aos tons gerados, misturando múltiplos inteiros da frequência fundamental, o que dá um timbre mais rico. Afeta os tons gerados *depois* de ser chamada.

- *harmónico* é um inteiro igual ou superior a 1: 1 é a fundamental (a própria nota), 2 é uma oitava acima, 3 é uma oitava e uma quinta, e assim por diante.
- *amplitude* é a força relativa desse harmónico, de 0.0 a 1.0.

A fundamental (harmónico 1) existe sempre — pode ter qualquer amplitude, incluindo 0.0. Dar amplitude 0.0 a qualquer *outro* harmónico remove-o.

**Forma com array** — define vários de uma vez, como pares *harmónico, amplitude*: `h1, a1, h2, a2, ...` (numa só linha, ou num array de duas colunas).

**Sem argumentos** — apaga todos os harmónicos acrescentados, voltando à fundamental simples.

### Exemplo

    soundharmonics 2, 0.5       # acrescentar a oitava com metade da força
    soundharmonics 3, 0.25      # acrescentar a quinta acima dela
    sound 220, 1000
    soundharmonics              # de volta a um tom puro

    rem o mesmo, definido de uma vez
    soundharmonics {2, 0.5, 3, 0.25}
    sound 220, 1000

### Ver também

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundWaveform](./soundwaveform.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
