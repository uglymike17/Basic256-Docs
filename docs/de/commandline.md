---
title: "Kommandozeilenoptionen"
sidebar_label: "Kommandozeilenoptionen"
---

## Kommandozeilenoptionen

### Beschreibung

Wenn du BASIC256 von der Kommandozeile (Shell oder cmd) startest, kannst du Optionen angeben, die die Benutzeroberfläche und ihr Verhalten ändern. Die Optionen stehen in der Tabelle unten. Jede Option hat eine Kurzform und eine oder mehrere Langformen; beide bewirken genau dasselbe.

|  |  |
|----|----|
| Option | Beschreibung/Verwendung |
| -h, --help | Zeigt die Liste der Optionen an und beendet das Programm. Unter Windows bewirkt -? dasselbe. |
| --help-all | Wie --help, listet aber zusätzlich die Optionen auf, die Qt selbst versteht. |
| -v, --version | Zeigt die BASIC256-Version an und beendet das Programm. |
| -l, --lang, --language *Sprache* | Legt Sprache/Gebietsschema fest. Übersetzungen gibt es für „de“, „en“, „es“, „fr“, „it“, „nl“, „pt“ und „ru“. Ein Gebietsschema mit Region, etwa „nl_BE“, fällt auf den Sprachteil zurück. Ohne diese Option wird das Gebietsschema des Systems verwendet. |
| -r, --run | Lädt das Programm und führt es aus; der Code bleibt sichtbar, und der Benutzer kann ihn erneut ausführen. |
| -a, --app, --application | Lädt das Programm und führt es im Anwendungsmodus aus; BASIC-256 wird geschlossen, sobald das Programm fertig ist. |
| -g, --graph | Lädt das Programm und führt es aus; nur das Grafikausgabefenster ist sichtbar. |
| -t, --text | Lädt das Programm und führt es aus; nur das Textausgabefenster ist sichtbar. |
| -f, --full | Zusammen mit -r, -a, -g oder -t: Das Fenster wird auf den gesamten verfügbaren Bildschirm vergrößert. Allein angegeben wird es ignoriert. |
| -s, --silent | Führt das Programm ganz ohne grafische Oberfläche aus. Die Ausgabe von PRINT geht an die Standardausgabe, Fehler gehen an die Standardfehlerausgabe, und der Exit-Status des Prozesses sagt, ob das Programm erfolgreich war. Erfordert einen Dateinamen und kann nicht mit -r, -a, -g oder -t kombiniert werden. |

Auf der Kommandozeile kann auch der Name eines BASIC256-Programms angegeben werden; er muss jedoch auf <u>*.kbs*</u> enden. Die Datei wird in das Editierfenster geladen und automatisch ausgeführt, wenn zusätzlich die Option -r angegeben ist.

Mit den Optionen -a, -g und -t führt man ein Programm wie eine Anwendung aus, ohne den Code zu zeigen. Beachte, dass die Anweisungen [GraphVisible](./graphvisible.md), [EditVisible](./editvisible.md) und [OutputVisible](./outputvisible.md) in einem Programm während des Laufs ausgeführt werden; ein Programm kann also ein Fenster wieder einblenden, das die Option ausgeblendet hatte.

Ohne einen Dateinamen werden -r, -a, -g und -t ignoriert, und die normale Entwicklungsumgebung öffnet sich. -s ist strenger: Es meldet das Problem auf der Standardfehlerausgabe und endet mit dem Exit-Status 1. Dasselbe passiert, wenn die Datei nicht geladen werden kann oder das Programm mit einem Fehler endet. Ein Programm, das bis zum Ende durchläuft, endet mit dem Status 0.

Unter Windows ist BASIC256 ein Fensterprogramm und kein Konsolenprogramm. Die Ausgabe von --help und --version sowie die Meldungen und die PRINT-Ausgabe von -s werden in die Konsole geschrieben, aus der es gestartet wurde; wird es aus dem Explorer oder über eine Verknüpfung gestartet, gibt es keine solche Konsole, und dieser Text geht verloren.

### Beispiel

    basic256 -r hello.kbs

    basic256 -g -f Mandelbrot-256.kbs

    basic256 -s makeindex.kbs > index.txt

führt ein Programm in der Entwicklungsumgebung aus, füllt dann den Bildschirm nur mit
der Grafik eines Programms und führt schließlich ein Programm ganz ohne Fenster aus,
wobei seine Ausgabe in einer Datei landet.

### Siehe auch

[EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md), [OutputVisible](./outputvisible.md)

### Versionsgeschichte

|            |                     |
|------------|---------------------|
| 0.9.6.67   | Neu in dieser Version |
| 1.99.99.55 | Option -a hinzugefügt |
| 2.1        | Optionen -g, -t, -f und -s hinzugefügt; --help, --version und die Langformen der älteren Optionen dokumentiert |
