---
title: "System"
sidebar_label: "System"
---

## System (Anweisung)

### Format

**system** [Ausdruck](./expressions.md)\
**system** ( [Ausdruck](./expressions.md) )

### Beschreibung

Führt einen Befehl oder ein anderes Programm aus und wartet, bis es fertig ist. WARNUNG: Das kann eine sehr gefährliche Anweisung sein. Benutze sie nur, wenn du weißt, was du tust.

Das Programm, das als Erstes in der Zeichenkette steht, wird direkt gestartet, mit dem Rest der Zeichenkette als Argumenten. Es wird kein Terminalfenster geöffnet und keine Befehls-Shell verwendet, und was der Befehl ausgibt, wird verworfen. Befehle, die in eine Shell eingebaut und keine eigenen Programme sind – unter Windows **dir**, **copy** und **del** –, brauchen die Shell ausdrücklich: system "cmd /c dir > files.txt" schreibt die Liste der Dateien in files.txt, während system "dir" stillschweigend nichts tut.

Die Anweisung ist abgeschaltet, solange sie nicht unter Einstellungen/Erweitert/„SYSTEM-Anweisung erlauben“ erlaubt ist. Mit **Nicht erlauben**, der Voreinstellung, hält sie das Programm mit dem Fehler „You do not have permission to use this statement/function.“ an. Mit **Benutzer um Bestätigung bitten** zeigt BASIC256 den Befehl an und fragt vorher; ein Programm, das mit --silent läuft, kann nicht gefragt werden und wird abgewiesen. **Erlauben** führt jeden Befehl ohne Rückfrage aus.

### Beispiel

    system "notepad"
    print "Notepad has been closed."

Öffnet unter Windows den Editor (Notepad) und gibt die Meldung aus, sobald er wieder geschlossen ist.

### Siehe auch

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.5h | Neu in dieser Version |
