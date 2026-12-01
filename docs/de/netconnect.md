---
title: "NetConnect"
sidebar_label: "NetConnect"
---

## NetConnect (Anweisung)

### Format

**netconnect** *Servername*, *Portnummer*\
**netconnect** ( *Servername*, *Portnummer* )\
**netconnect** [Netzwerk_Socketnummer](./integerexpressions.md), *Servername*, *Portnummer*\
**netconnect** ( [Netzwerk_Socketnummer](./integerexpressions.md), *Servername*, *Portnummer* )

### Beschreibung

Öffnet eine Netzwerkverbindung (als Client) zu einem Server. Die IP-Adresse oder der Hostname des Servers wird im Argument *Servername* angegeben, die Portnummer im Argument *Portnummer*. Wird keine [Netzwerk_Socketnummer](./integerexpressions.md) angegeben, wird die Socketnummer null (0) verwendet.

### Beispiel

Öffne zwei BASIC-256-Fenster auf einem Computer. Füge den „Server“-Code in das eine und den „Client“-Code in das andere ein. Starte zuerst den Server und dann den Client. So siehst du, wie die Nachrichten zwischen den beiden Prozessen hin- und hergeschickt werden.

#### Server-Code

    # eine Nachricht empfangen und eine Bestätigung zurückschicken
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

zeigt (wobei xxx.xxx.xxx.xxx die IPv4-Adresse deines Computers ist)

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

#### Client-Code

    # den Benutzer eine Nachricht eingeben lassen und sie an den Server schicken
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

zeigt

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

### Siehe auch

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.31 | Neu in dieser Version |
