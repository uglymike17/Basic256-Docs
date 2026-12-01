---
title: "NetConnect"
sidebar_label: "NetConnect"
---

## NetConnect (Instrução)

### Formato

**netconnect** *nome_do_servidor*, *número_da_porta*\
**netconnect** ( *nome_do_servidor*, *número_da_porta* )\
**netconnect** [número_de_socket_de_rede](./integerexpressions.md), *nome_do_servidor*, *número_da_porta*\
**netconnect** ( [número_de_socket_de_rede](./integerexpressions.md), *nome_do_servidor*, *número_da_porta* )

### Descrição

Abre uma ligação de rede (cliente) a um servidor. O endereço IP ou o nome do servidor é indicado no argumento *nome_do_servidor*, e o número da porta de rede no argumento *número_da_porta*. Se o [número_de_socket_de_rede](./integerexpressions.md) não for indicado, é usado o socket número zero (0).

### Exemplo

Abra duas instâncias do BASIC-256 no mesmo computador. Cole o código do “servidor” numa e o código do “cliente” na outra. Execute primeiro o servidor e depois o cliente. Pode ver como as mensagens vão e vêm entre os dois processos.

#### Código do servidor

    # receber uma mensagem e responder que correu bem
    print "wait for connection on " + netaddress()
    netlisten 9997
    print "got connection"
    do
       while not netdata
          pause .1
          print ".";
       end while
       n$ = netread
       print n$
       netwrite "I got '" + n$ + "'."
    until n$ = "end"
    netclose

vai mostrar (em que xxx.xxx.xxx.xxx é o endereço IPv4 do seu computador)

    wait for connection on xxx.xxx.xxx.xxx
    got connection
    .1 Hi There
    ....2 Hi There
    ........3 Hi There
    ..........4 Hi There
    .....5 Hi There
    .......6 Hi There
    ....7 Hi There
    ..........8 Hi There
    ....9 Hi There
    .....10 Hi There
    .end

#### Código do cliente

    # o utilizador escreve uma mensagem, que é enviada para o servidor
    input "enter message?", m$
    netconnect "127.0.0.1", 9997
    for t = 1 to 10
       pause rand
       netwrite t + " " + m$
       print netread
    next t
    netwrite "end"
    print netread
    netclose

vai mostrar

    enter message?Hi There
    I got '1 Hi There'.
    I got '2 Hi There'.
    I got '3 Hi There'.
    I got '4 Hi There'.
    I got '5 Hi There'.
    I got '6 Hi There'.
    I got '7 Hi There'.
    I got '8 Hi There'.
    I got '9 Hi There'.
    I got '10 Hi There'.
    I got 'end'.

### Ver também

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.31 | Novo nesta versão |
