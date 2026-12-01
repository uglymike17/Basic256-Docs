---
title: "Readbyte"
sidebar_label: "Readbyte"
---

## ReadByte (Função)

### Formato

**readbyte**\
**readbyte** ( )\
**readbyte** ( [número_de_ficheiro_aberto](./integerexpressions.md) )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Lê e devolve o byte seguinte (8 bits) de um ficheiro aberto, como um número de 0 a 255. Se o número de ficheiro não for indicado, é usado o número de ficheiro zero (0).\
O ficheiro deve ser aberto com a instrução [Openb](./open.md), para que não haja conversão ASCII de CR/LF.\
Se estiver a ler uma porta série aberta com [OpenSerial](./openserial.md), não há conversão. Além disso, é devolvido -1 se não houver dados no buffer de receção.

### Exemplo

    cls
    f$ = "binary.dat"

    print "new file"
    openb f$
    reset
    for t = 1 to 20
       n = r()
       print n+" ";
       writebyte n
    next t
    print
    close

    print "open and read"
    openb f$
    while not eof
       print readbyte()+" ";
    end while
    print

    print "position to 10 and read"
    seek 10
    while not eof
       print readbyte()+" ";
    end while
    print

    close

    end

    function r()
       r = int(rand*256)
    end function

vai mostrar algo como

    new file
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165
    open and read
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165
    position to 10 and read
    1 62 113 130 202 52 185 51 37 165

### Ver também

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Histórico

|         |                   |
|---------|-------------------|
| 1.1.4.0 | Acrescentada a porta série |
