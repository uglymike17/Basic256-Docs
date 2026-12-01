---
title: "Netdata"
sidebar_label: "Netdata"
---

## NetData (Funzione)

### Formato

**netdata**\
**netdata** ( )\
**netdata** ( [numero_socket_di_rete](./integerexpressions.md) )

restituisce [espressione_booleana](./booleanexpressions.md)

### Descrizione

Restituisce vero se ci sono dati in attesa di essere letti con la funzione [NetRead](./netread.md), altrimenti falso. Se il [numero_socket_di_rete](./integerexpressions.md) non è indicato, viene usato il socket numero zero (0).

### Esempio

Vedi l'esempio d'uso nella pagina [NetConnect](./netconnect.md).

### Vedi anche

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.31 | Nuovo in questa versione |
