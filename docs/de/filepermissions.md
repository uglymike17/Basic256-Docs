---
title: "Datei- und Ordnerberechtigungen"
sidebar_label: "Dateiberechtigungen"
---

## Datei- und Ordnerberechtigungen

### Beschreibung

BASIC-256-Programme werden weitergegeben, heruntergeladen und herumgereicht und
oft von jemandem ausgeführt, der sie nicht geschrieben und nicht gelesen hat.
Damit ein Programm nicht heimlich Dateien an anderer Stelle auf dem Computer
beschädigen, löschen oder lesen kann, wird jede Anweisung, die eine Datei oder
einen Ordner nennt, vor der Ausführung geprüft.

**Ein Programm darf seinen eigenen Ordner frei benutzen.** Der Ordner, aus dem
das Programm geladen wurde, und alle Ordner darunter gehören dem Programm. Dort
werden Dateien ohne Rückfrage angelegt, gelesen, geschrieben und gelöscht. Die
meisten Programme greifen nie auf etwas anderes zu und merken von alldem nichts.

Beim Start aus der Entwicklungsumgebung ist das der Ordner, in dem die
Programmdatei gespeichert ist. Beim Start von der Kommandozeile ist es der
Ordner, in dem du warst, als du BASIC-256 gestartet hast.

**Über alles außerhalb dieses Ordners entscheidet der Benutzer**, nicht das Programm.

### Anweisungen, die geprüft werden

| Anweisung | Was geprüft wird |
|----|----|
| [Open](./open.md), [Openb](./open.md) | die Datei, die geöffnet wird |
| [Kill](./kill.md) | die Datei, die gelöscht wird |
| [MkDir](./mkdir.md) | der Ordner, der angelegt wird |
| [ImgSave](./imgsave.md) | die Bilddatei, die geschrieben wird |
| [DbOpen](./dbopen.md) | die Datenbankdatei, die geöffnet wird |
| [DbExecute](./dbexecute.md), [DbOpenSet](./dbopenset.md) | die Datei, die eine Anweisung `ATTACH DATABASE` oder `VACUUM INTO` nennt |

### Anweisungen, die nicht geprüft werden

[Read](./read.md), [Readline](./readline.md), [Readbyte](./readbyte.md),
[Write](./write.md), [Writeline](./writeline.md), [Writebyte](./writebyte.md),
[Seek](./seek.md), [Reset](./reset.md), [Close](./close.md), [Eof](./eof.md) und
[Size](./size.md) werden **nicht** eigens geprüft. Sie arbeiten alle mit einer
Datei, die [Open](./open.md) bereits geöffnet hat, und die Entscheidung fiel
schon dort. Ein Programm, das zehntausend Zeilen schreibt, wird höchstens einmal
gefragt, nämlich beim Öffnen der Datei.

[Exists](./exists.md), [Dir](./dir.md), [Currentdir](./currentdir.md) und
[Changedir](./changedir.md) lesen oder ändern den Inhalt keiner Datei und werden
nicht geprüft.

### Wie um Erlaubnis gefragt wird

Läuft ein Programm in der Entwicklungsumgebung und greift über seinen Ordner
hinaus, erscheint ein Fenster mit dem vollständigen Pfad, den es benutzen will,
und drei Antworten (die Schaltflächen sind englisch beschriftet):

| Antwort | Bedeutung |
|----|----|
| Nicht erlauben (Don't allow) | Die Anweisung scheitert mit einem Fehler. Das gilt auch, wenn das Fenster einfach geschlossen wird. |
| Einmal erlauben (Allow once) | Diese eine Anweisung wird ausgeführt. Die nächste fragt erneut. |
| Für diesen Lauf erlauben (Allow for this run) | Bis zum Ende des Programms wird nichts mehr gefragt. |

Ein „Nicht mehr fragen“ gibt es hier absichtlich nicht: Die weitestgehende
Antwort endet mit dem Programm.

Eine dauerhafte Antwort wird in den **Einstellungen** auf der Registerkarte
„Erweitert“ unter *Dateien außerhalb des Programmordners erlauben* festgelegt:

| Einstellung | Bedeutung |
|----|----|
| Nicht erlauben | Ein Zugriff außerhalb des Ordners scheitert immer. |
| Benutzer um Bestätigung bitten | Das Fenster oben erscheint. Das ist die Voreinstellung. |
| Erlauben | Keine Prüfung; jede Datei auf dem Computer darf benutzt werden. |

Die Einstellungen lassen sich mit einem Passwort schützen, sodass eine Schule
oder ein Elternteil dies einmal festlegen und dabei belassen kann.

Beim Start von der Kommandozeile mit `-s` oder `--silent` gibt es niemanden, den
man fragen könnte; ein Programm, das über seinen Ordner hinausgreift, wird
deshalb abgewiesen.

In der Browserversion wird gar nicht geprüft. Die Dateien, die ein Programm dort
sieht, gehören allein dem Browser und dieser Seite und kommen an den Rest des
Computers ohnehin nicht heran.

### Wissenswertes

**[Changedir](./changedir.md) verschiebt die Grenze nicht.** Der Ordner, den ein
Programm benutzen darf, wird beim Start des Programms festgelegt. `changedir`
ändert das Arbeitsverzeichnis, ein einfacher Dateiname wird also anderswo
gesucht, aber der Bereich, den das Programm benutzen darf, wandert nicht mit.

**Pfade werden vor der Prüfung aufgelöst.** `"../../wages.txt"` wird zu der
tatsächlichen Datei aufgelöst, die gemeint ist, ebenso Verknüpfungen und
symbolische Links. Ein Pfad, der aus dem Ordner hinaus- und wieder hineinführt –
zum Beispiel `"pictures/../notes.txt"` –, liegt im Ordner und ist erlaubt.

**Eine vom Benutzer gewählte Datei ist bereits erlaubt.** Kommt ein Pfad von
[OpenFileDialog oder SaveFileDialog](./opensavefiledialog.md) zurück, hat der
Benutzer diese Datei selbst ausgewählt; deshalb wird dazu nichts weiter gefragt,
auch wenn sie anderswo auf dem Computer liegt. So arbeitet ein Programm sauber
mit einer Datei außerhalb seines eigenen Ordners.

**Eine Ablehnung ist ein Fehler, den ein Programm abfangen kann.** Es ist
`ERROR_PERMISSION`, Nummer 46, *You do not have permission to use this
statement/function*, und die Meldung nennt den Pfad. Ein Programm, dem man
vernünftigerweise Nein sagen kann, setzt die Anweisung in einen
[Try / Catch](./try.md)-Block und macht weiter.

### Datenbanken

[DbOpen](./dbopen.md) wird geprüft, aber das betrifft nur die erste Datei. Man
kann SQLite anweisen, über eine bereits offene Verbindung weitere Dateien zu
öffnen; deshalb wird die Datei, die `ATTACH DATABASE` oder `VACUUM INTO` nennt,
genauso geprüft. Eine zweite Datenbank neben dem Programm anzuhängen funktioniert
wie bisher; eine an anderer Stelle wird abgewiesen.

Zwei Formen werden gleich abgewiesen statt geprüft, weil sich nicht vorher wissen
lässt, was sie tun würden: ein Name in Form einer `file:`-URI, die ihre eigenen
Einstellungen mitbringt, und ein Name, der von einem Ausdruck zusammengesetzt
wird, statt als Text dazustehen. `ATTACH DATABASE ':memory:'` braucht keine
Datei und ist immer erlaubt.

### Ordner entfernen

Es gibt keine Anweisung `rmdir`. Um einen Ordner zu entfernen, führst du mit der
Anweisung [System](./system.md) den Befehl deines Betriebssystems dafür aus; das
regelt in den Einstellungen getrennt davon *SYSTEM-Anweisung erlauben*, und das
ist standardmäßig ausgeschaltet. Unter Windows ist `rmdir` in den
Befehlsinterpreter eingebaut und kein eigenes Programm, deshalb muss es als
`system "cmd /c rmdir myfolder"` ausgeführt werden.

### Netzwerk

[NetListen](./netlisten.md) nimmt nur Verbindungen von diesem Computer an, solange
das in den Einstellungen nicht geändert wird. Siehe diese Seite.

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [System](./system.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

Eingeführt nach Version 2.2.0.
