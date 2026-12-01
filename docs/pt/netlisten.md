---
title: "Netlisten"
sidebar_label: "Netlisten"
---

## NetListen (Instrução)

### Formato

**netlisten** *número_da_porta*\
**netlisten** ( *número_da_porta*)\
**netlisten** [número_de_socket_de_rede](./integerexpressions.md), *número_da_porta*\
**netlisten** ( [número_de_socket_de_rede](./integerexpressions.md), *número_da_porta*)

### Descrição

Abre uma ligação de rede (servidor) numa porta determinada e espera que outro programa se ligue. Se o [número_de_socket_de_rede](./integerexpressions.md) não for indicado, é usado o socket número zero (0).

### Exemplo

Veja o exemplo de utilização na página [NetConnect](./netconnect.md).

### Permissões

Netlisten só aceita ligações de programas que estejam a correr no mesmo computador. É disso que precisa um par de programas escritos e testados em conjunto, e impede que um programa abra uma porta de entrada no computador a partir do exterior.

Para aceitar ligações de outros computadores — dois computadores de uma sala de aula a falar um com o outro, por exemplo — marque *NETLISTEN aceita ligações de outros computadores* no separador Avançado das Preferências.

### Ver também

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.6.31 | Novo nesta versão |
