---
title: "Readline"
sidebar_label: "Readline"
---

## Readline (Função)

### Formato

**readline**\
**readline** ( )\
**readline** ( [número_de_ficheiro_aberto](./integerexpressions.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Lê e devolve a linha seguinte de um ficheiro aberto, **incluindo o fim de linha** que a termina. No fim do ficheiro devolve a string vazia; use [Eof](./eof.md) para saber quando tudo foi lido. Se o número de ficheiro não for indicado, é usado o número de ficheiro zero (0).

Num ficheiro aberto com [Open](./open.md), o fim de linha é devolvido como um único avanço de linha, chr(10), sejam quais forem os fins de linha usados no ficheiro. Um ficheiro aberto com [Openb](./open.md) devolve o fim de linha exatamente como está guardado, por isso uma linha de um ficheiro do Windows termina com chr(13) + chr(10). A última linha de um ficheiro não tem fim de linha se o ficheiro não terminar com um.

Mostrar a linha tal como está mostra uma linha vazia a seguir. Para obter só o texto, remova o fim de linha com [Rtrim](./rtrim.md), que também remove os espaços no fim da linha, ou com [Replace](./replace.md).

### Exemplo

    open "lines.txt"
    reset
    writeline "one"
    write "two"
    seek 0
    a = readline
    b = readline
    print length(a) + " " + asc(right(a, 1)) + " " + length(b)
    print "[" + rtrim(a) + "]"
    close

vai mostrar

    4 10 3
    [one]

A primeira linha é "one" mais o fim de linha, quatro caracteres; a segunda não tem fim de linha porque o ficheiro não termina com um.

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|     |     |
|-----|-----|
|     |     |
