---
title: "Freefile"
sidebar_label: "Freefile"
---

## Freefile (Função)

### Formato

**freefile**\
**freefile** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

O BASIC256 permite ter vários ficheiros abertos ao mesmo tempo. A função **freefile** devolve um [número_de_ficheiro_aberto](./integerexpressions.md) livre, que pode usar no próximo [Open](./open.md) ou [Openb](./open.md). Quando um ficheiro é fechado, **freefile** devolve esse [número_de_ficheiro_aberto](./integerexpressions.md) à lista de números de ficheiro disponíveis e pode voltar a atribuí-lo.

### Exemplo

    # copiar um ficheiro binário para outro
    k = 0
    source = freefile
    openb source,"file.pdf"
    dest = freefile
    openb dest,"file_copy.pdf"
    reset dest
    while not eof(source)
       writebyte dest, readbyte(source)
       k++
    end while
    close dest
    close source
    print k + " bytes copied."

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.17 | Novo nesta versão |
