---
title: "NetConnect"
sidebar_label: "NetConnect"
---

## NetConnect (Оператор)

### Формат

**netconnect** *имя_сервера*, *номер_порта*\
**netconnect** ( *имя_сервера*, *номер_порта* )\
**netconnect** [номер_сетевого_сокета](./integerexpressions.md), *имя_сервера*, *номер_порта*\
**netconnect** ( [номер_сетевого_сокета](./integerexpressions.md), *имя_сервера*, *номер_порта* )

### Описание

Открывает сетевое подключение (клиент) к серверу. IP-адрес или имя сервера задаётся аргументом *имя_сервера*, а номер сетевого порта — аргументом *номер_порта*. Если [номер_сетевого_сокета](./integerexpressions.md) не указан, используется сокет номер ноль (0).

### Пример

Откройте на одном компьютере два экземпляра BASIC-256. Вставьте код «сервера» в один, а код «клиента» в другой. Сначала запустите сервер, затем клиент. Вы увидите, как сообщения пересылаются туда и обратно между двумя разными процессами.

#### Код сервера

    # получить сообщение и отправить подтверждение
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

выведет (где xxx.xxx.xxx.xxx — адрес IPv4 вашего компьютера)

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

#### Код клиента

    # пользователь вводит сообщение, и оно отправляется серверу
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

выведет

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

### См. также

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.31 | Новое в этой версии |
