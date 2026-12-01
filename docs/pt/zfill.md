---
title: "Zfill"
sidebar_label: "Zfill"
---

## zfill (Função)

### Formato

**zfill** ( [expressão_string](./stringexpressions.md), [expressão_comprimento](./integerexpressions.md))

devolve [expressão_string](./stringexpressions.md)

### Descrição

Devolve uma string alinhada à direita com pelo menos [expressão_comprimento](./integerexpressions.md) caracteres, com zeros acrescentados à esquerda. Um número é primeiro convertido numa string, e uma string que já tenha o comprimento suficiente é devolvida como está. O sinal de menos é tratado como qualquer outro carácter, por isso zfill(-5, 4) é "00-5". É equivalente a **rjust** ( [expressão_string](./stringexpressions.md), [expressão_comprimento](./integerexpressions.md), “0”).

### Exemplo

    print zfill(7, 3)
    print zfill("42", 5)
    print zfill(12345, 3)

vai mostrar

    007
    00042
    12345

### Ver também

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Histórico

|       |                |
|-------|----------------|
| 2.0.0 | Novo nesta versão |
