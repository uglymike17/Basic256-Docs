---
title: "Netwrite"
sidebar_label: "Netwrite"
---

## NetWrite (Instrução)

### Formato

**netwrite** [expressão_string](./stringexpressions.md)\
**netwrite** ( [expressão_string](./stringexpressions.md) )\
**netwrite** [número_de_socket_de_rede](./integerexpressions.md), [expressão_string](./stringexpressions.md)\
**netwrite** ( [número_de_socket_de_rede](./integerexpressions.md), [expressão_string](./stringexpressions.md) )

### Descrição

Envia uma string pela ligação de rede aberta indicada. Se o [número_de_socket_de_rede](./integerexpressions.md) não for indicado, é usado o socket número zero (0).

### Exemplo

Veja o exemplo de utilização na página [NetConnect](./netconnect.md).

### Ver também

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.31 | Novo nesta versão |
