---
title: "Writeline"
sidebar_label: "Writeline"
---

## Writeline (Instrução)

### Formato

**writeline** [expressão_string](./stringexpressions.md)\
**writeline** ( [expressão_string](./stringexpressions.md) )\
**writeline** [número_de_ficheiro_aberto](./integerexpressions.md), [expressão_string](./stringexpressions.md)\
**writeline** ( [número_de_ficheiro_aberto](./integerexpressions.md), [expressão_string](./stringexpressions.md) )

### Descrição

Escreve a [expressão_string](./stringexpressions.md), seguida de um fim de linha, num ficheiro aberto, na posição do ponteiro do ficheiro, e põe o ponteiro logo a seguir ao que foi escrito. Se o número de ficheiro não for indicado, é usado o número de ficheiro zero (0).

[Open](./open.md) põe o ponteiro do ficheiro no início do ficheiro, por isso escrever num ficheiro que já tem texto escreve por cima dele a partir do início. Para acrescentar linhas a seguir ao texto que já lá está, ponha primeiro o ponteiro no fim com **seek size** (veja [Seek](./seek.md) e [Size](./size.md)). Para deitar fora o texto antigo e começar de novo, use [Reset](./reset.md).

Num ficheiro aberto com [Open](./open.md), o fim de linha é o que o sistema operativo usa: no Windows são dois caracteres, um retorno do carro e um avanço de linha; nos outros sistemas, um único avanço de linha.

### Exemplo

    open "list.txt"
    reset
    writeline "apples"
    writeline "bread"
    close

    open "list.txt"
    # sem este seek, writeline escreveria por cima de "apples"
    seek size
    writeline "cheese"
    seek 0
    while not eof
       print rtrim(readline)
    end while
    close

vai mostrar

    apples
    bread
    cheese

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|       |                |
|-------|----------------|
| 0.9.4 | Novo nesta versão |
