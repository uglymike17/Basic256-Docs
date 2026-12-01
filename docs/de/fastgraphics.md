---
title: "Fastgraphics"
sidebar_label: "Fastgraphics"
---

## FastGraphics (Anweisung)

### Format

**fastgraphics**

### Beschreibung

Schaltet den Fastgraphics-Modus ein, bis das Programm angehalten wird. Im Fastgraphics-Modus wird die Grafikanzeige erst aktualisiert, wenn ein REFRESH-Befehl kommt. Damit lassen sich aufwendige Animationen deutlich beschleunigen und Flackern vermeiden.

### Hinweis

Bei Animationen empfiehlt es sich, alle Zeichenbefehle in Unterprogrammen auszuführen und erst nach dem Zeichnen eines vollständigen Bildes einen einzigen REFRESH-Befehl zu geben.

### Siehe auch

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [FrameRate](./framerate.md), [Graphheight](./graphheight.md), [Graphsize](./graphsize.md), [Graphwidth](./graphwidth.md), [Refresh](./refresh.md)
