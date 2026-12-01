---
title: "Freenet"
sidebar_label: "Freenet"
---

## FreeNet (Funzione)

### Formato

**freenet**\
**freenet** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

BASIC256 permette di avere più connessioni di rete aperte contemporaneamente. La funzione **freenet** restituisce un [numero_socket_di_rete](./integerexpressions.md) libero che puoi usare nella prossima istruzione [NetConnect](./netconnect.md). Quando una connessione viene chiusa, **freenet** rimette quel [numero_socket_di_rete](./integerexpressions.md) nell'elenco dei numeri di connessione disponibili e può riassegnarlo.

### Vedi anche

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Cronologia

0.9.9.17 - Nuovo in questa versione
