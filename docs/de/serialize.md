---
title: "Serialize"
sidebar_label: "Serialize"
---

## Serialize (Funktion)

### Format

**serialize** ( [Variable\[](./arrays.md)\] )\
**serialize** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Die Anweisung serialize erzeugt eine Zeichenkette, die die Dimensionen, Typen und Werte eines Arrays kodiert. Die Funktion [Unserialize](./unserialize.md) nimmt eine solche „serialisierte“ Zeichenkette und gibt ein Array oder eine Liste zurück.

Entwickler erzeugen oft eine serialisierte Zeichenkette, um die Werte eines Arrays in einer Datendatei oder einer Datenbanktabelle zu speichern.

#### Format des serialisierten Arrays

Die Zeichenkette mit den Daten des Arrays ist eine Folge von Werten, getrennt durch einen Doppelpunkt ‚:‘. Der erste Wert ist die Anzahl der Zeilen, der zweite die Anzahl der Spalten. Ein eindimensionales Array hat eine einzige Zeile (1) und die Länge im zweiten Wert. Danach folgen die Elemente des Arrays. Das erste Zeichen jedes Werts ist ein Kennbyte für den Datentyp (‚0‘ – ohne Wert, ‚1‘ – ganze Zahl, ‚2‘ – Gleitkommazahl und ‚3‘ – Zeichenkette). Danach folgen die eigentlichen Daten. Zeichenketten werden hexadezimal umgewandelt, damit Unicode- und Sonderzeichen unverändert gespeichert werden. Die zurückgegebenen Zeichenketten enthalten NUR ‚:‘, ‚.‘, ‚0‘–‚9‘ und ‚a‘–‚f‘.

Das Array {1,2,3,4,5.555,“six”} wird zu “1:6:11:12:13:14:25.555:3736978” serialisiert und das Array {{1,2},{3,4}} zu “2:2:11:12:13:14”.

### Beispiel

    dim a(3,4)
    a[0,0] = 0
    a[1,1] = 1
    a[2,2] = 2
    a[0,1] = 'string with "quotes"'
    a[1,2] = 1.234

    stuff = serialize(a[])
    print stuff

    dim c = unserialize(stuff)
    # das Array c ist eine genaue Kopie des Arrays a

zeigt

    3:4:10:3737472696e672077697468202271756f74657322:0:0:0:11:21.234:0:0:0:12:0

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|            |                                                               |
|------------|---------------------------------------------------------------|
| 1.99.99.66 | Neu in dieser Version                                         |
| 1.99.99.72 | Erforderliches \[\] bei der Übergabe einer Array-Variable hinzugefügt |
