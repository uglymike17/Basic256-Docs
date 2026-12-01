---
title: "Getsetting"
sidebar_label: "Getsetting"
---

## GetSetting (Funzione)

### Formato

**getsetting** ( [nome_programma](./stringexpressions.md), [nome_chiave](./stringexpressions.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Legge un'impostazione dal registro di sistema (o da un altro archivio persistente). Questa funzione ha bisogno del [nome_programma](./stringexpressions.md) e del [nome_chiave](./stringexpressions.md) per accedere a un'impostazione salvata in precedenza. Se l'impostazione richiesta non è mai stata salvata, viene restituita la stringa vuota “”.

Il valore salvato sarà disponibile per gli altri programmi BASIC-256 e dovrebbe restare disponibile a lungo.

Questa istruzione può essere disattivata per possibili problemi di sicurezza del sistema. La disponibilità si configura nell'IDE dal menu Modifica\>Preferenze.

### Esempio

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

visualizzerà

    value of setting

### Vedi anche

[SetSetting](./setsetting.md)

### Nuovo nella versione

0.9.6.38
