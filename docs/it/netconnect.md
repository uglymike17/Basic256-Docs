---
title: "NetConnect"
sidebar_label: "NetConnect"
---

## NetConnect (Istruzione)

### Formato

**netconnect** *nome_server*, *numero_porta*\
**netconnect** ( *nome_server*, *numero_porta* )\
**netconnect** [numero_socket_di_rete](./integerexpressions.md), *nome_server*, *numero_porta*\
**netconnect** ( [numero_socket_di_rete](./integerexpressions.md), *nome_server*, *numero_porta* )

### Descrizione

Apre una connessione di rete (client) verso un server. L'indirizzo IP o il nome del server si indica nell'argomento *nome_server*, e il numero della porta di rete nell'argomento *numero_porta*. Se il [numero_socket_di_rete](./integerexpressions.md) non è indicato, viene usato il socket numero zero (0).

### Esempio

Apri due istanze di BASIC-256 sullo stesso computer. Incolla il codice del “server” in una e il codice del “client” nell'altra. Avvia prima il server e poi il client. Vedrai i messaggi andare avanti e indietro tra i due processi.

#### Codice del server

    # riceve un messaggio e risponde che è andato a buon fine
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

visualizzerà (dove xxx.xxx.xxx.xxx è l'indirizzo IPv4 del tuo computer)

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

#### Codice del client

    # l'utente scrive un messaggio che viene inviato al server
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

visualizzerà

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

### Vedi anche

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.31 | Nuovo in questa versione |
