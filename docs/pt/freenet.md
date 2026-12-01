---
title: "Freenet"
sidebar_label: "Freenet"
---

## FreeNet (Função)

### Formato

**freenet**\
**freenet** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

O BASIC256 permite ter várias ligações de rede abertas ao mesmo tempo. A função **freenet** devolve um [número_de_socket_de_rede](./integerexpressions.md) livre, que pode usar na próxima instrução [NetConnect](./netconnect.md). Quando uma ligação é fechada, **freenet** devolve esse [número_de_socket_de_rede](./integerexpressions.md) à lista de números de ligação disponíveis e pode voltar a atribuí-lo.

### Ver também

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Histórico

0.9.9.17 - Novo nesta versão
