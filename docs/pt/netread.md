---
title: "Netread"
sidebar_label: "Netread"
---

## NetRead (Função)

### Formato

**netread**\
**netread** ( )\
**netread** ( [número_de_socket_de_rede](./integerexpressions.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Lê dados da ligação de rede indicada e devolve-os como uma string. Esta função espera até receber dados. Se o [número_de_socket_de_rede](./integerexpressions.md) não for indicado, é usado o socket número zero (0).

### Exemplo

Veja o exemplo de utilização na página [NetConnect](./netconnect.md).

### Ver também

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.31 | Novo nesta versão |
