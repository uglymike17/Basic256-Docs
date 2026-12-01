---
title: "Variablen"
sidebar_label: "Variablen"
---

## Variablen

Eine Variable kannst du dir als Platz im Speicher des Computers vorstellen, an dem man Dinge aufbewahrt. Jede Variable hat einen Namen, der mit einem Buchstaben beginnen muss und aus beliebig vielen Buchstaben, Ziffern und Dollarzeichen bestehen kann. Bei den Namen wird Groß- und Kleinschreibung unterschieden: Die Variable ‚a‘ ist nicht dieselbe wie die Variable „A“.\
In BASIC-256 musst du eine Variable nicht festlegen, bevor du sie benutzt. Die Variable entsteht, wenn ihr zum ersten Mal ein Wert zugewiesen wird, und behält ihren Wert, bis das Programm [endet](./end.md) oder die Variable mit [unassign](./unassign.md) geleert wird.

Das Schlüsselwort **let** darf wahlweise vor einer Zuweisung stehen; `let a = 99` tut also genau dasselbe wie `a = 99`. Es wird aus Kompatibilität mit älteren BASIC-Dialekten akzeptiert und kann bei der Zuweisung an eine einfache Variable, an ein ganzes [Array](./arrays.md) oder an ein einzelnes Array-Element verwendet werden.

### Beispiel

|  |  |
|----|----|
| a = 99 | Weist der Variable a die ganze Zahl 99 zu |
| nom = “Jim” | Weist der Variable nom die Zeichenkette “Jim” zu |
| print “Say hello to ” + nom | Hängt die Zeichenkette in nom an die Zeichenkette “Say hello to ” und zeigt das Ergebnis an |
| a = a + 1 | Nimmt den Wert von a, addiert eins und speichert den neuen Wert wieder in a |
| let a = 99 | Das optionale Schlüsselwort let; dasselbe wie a = 99 |

### Siehe auch

- [Variablenoperatoren](./variableoperators.md)

### Versionsgeschichte

|           |                             |
|-----------|-----------------------------|
| 1.99.99.8 | Typisierung von Variablen entfernt |
