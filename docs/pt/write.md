---
title: "Write"
sidebar_label: "Write"
---

## Write (Instrução)

### Formato

**write** [expressão_string](./stringexpressions.md)\
**write** ( [expressão_string](./stringexpressions.md) )\
**write** [número_de_ficheiro_aberto](./integerexpressions.md), [expressão_string](./stringexpressions.md)\
**write** ( [número_de_ficheiro_aberto](./integerexpressions.md), [expressão_string](./stringexpressions.md) )

### Descrição

Escreve a [expressão_string](./stringexpressions.md) num ficheiro aberto, na posição do ponteiro do ficheiro, e põe o ponteiro logo a seguir ao que foi escrito. Não é acrescentado nenhum fim de linha nem nenhum espaço, por isso um **write** seguinte continua na mesma linha; use [Writeline](./writeline.md) para terminar uma linha. Se o número de ficheiro não for indicado, é usado o número de ficheiro zero (0).

[Open](./open.md) põe o ponteiro do ficheiro no início do ficheiro, por isso escrever num ficheiro que já tem texto escreve por cima dele a partir do início. Use primeiro **seek size** para acrescentar no fim (veja [Seek](./seek.md) e [Size](./size.md)), ou [Reset](./reset.md) para esvaziar o ficheiro.

### Exemplo

    open "scores.txt"
    reset
    write "Ann 18 "
    write "Bob 25"
    seek 0
    print readline
    close

vai mostrar

    Ann 18 Bob 25

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|     |     |
|-----|-----|
|     |     |
