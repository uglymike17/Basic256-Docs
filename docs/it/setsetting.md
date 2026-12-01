---
title: "Setsetting"
sidebar_label: "Setsetting"
---

## SetSetting (Istruzione)

### Formato

**setsetting** [nome_programma](./stringexpressions.md), [nome_chiave](./stringexpressions.md), [espressione_stringa](./stringexpressions.md)\
**setsetting** ( [nome_programma](./stringexpressions.md), [nome_chiave](./stringexpressions.md), [espressione_stringa](./stringexpressions.md) )

### Descrizione

Salva una [espressione_stringa](./stringexpressions.md) nel registro di sistema (o in un altro archivio persistente). Il [nome_programma](./stringexpressions.md) e il [nome_chiave](./stringexpressions.md) servono a classificare le impostazioni e a garantire che vengano trovate quando servono e non vengano cambiate per sbaglio da un altro programma.

Il valore salvato sarà disponibile per gli altri programmi BASIC-256 e dovrebbe restare disponibile a lungo.

Questa istruzione può essere disattivata per possibili problemi di sicurezza del sistema. La disponibilità si configura nell'IDE dal menu Modifica\>Preferenze.

### Esempio

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

visualizzerà

    value of setting

### Vedi anche

[GetSetting](./getsetting.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.38 | Nuovo in questa versione |
