---
title: "Netdata"
sidebar_label: "Netdata"
---

## NetData (Função)

### Formato

**netdata**\
**netdata** ( )\
**netdata** ( [número_de_socket_de_rede](./integerexpressions.md) )

devolve [expressão_booleana](./booleanexpressions.md)

### Descrição

Devolve verdadeiro se houver dados à espera de serem lidos com a função [NetRead](./netread.md); caso contrário, devolve falso. Se o [número_de_socket_de_rede](./integerexpressions.md) não for indicado, é usado o socket número zero (0).

### Exemplo

Veja o exemplo de utilização na página [NetConnect](./netconnect.md).

### Ver também

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.31 | Novo nesta versão |
