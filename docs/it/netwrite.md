---
title: "Netwrite"
sidebar_label: "Netwrite"
---

## NetWrite (Istruzione)

### Formato

**netwrite** [espressione_stringa](./stringexpressions.md)\
**netwrite** ( [espressione_stringa](./stringexpressions.md) )\
**netwrite** [numero_socket_di_rete](./integerexpressions.md), [espressione_stringa](./stringexpressions.md)\
**netwrite** ( [numero_socket_di_rete](./integerexpressions.md), [espressione_stringa](./stringexpressions.md) )

### Descrizione

Invia una stringa alla connessione di rete aperta indicata. Se il [numero_socket_di_rete](./integerexpressions.md) non è indicato, viene usato il socket numero zero (0).

### Esempio

Vedi l'esempio d'uso nella pagina [NetConnect](./netconnect.md).

### Vedi anche

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.31 | Nuovo in questa versione |
