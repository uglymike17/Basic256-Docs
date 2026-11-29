---
title: "Key"
sidebar_label: "Key"
---

## Key (Función)

### Formato

key\
key()\
key([obtener_unicode](./booleanexpressions.md))

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve inmediatamente un valor entero que corresponde a la tecla pulsada en ese momento (si se omite el argumento o es falso), o el número de carácter Unicode si el argumento es verdadero. Si no se ha pulsado ninguna tecla desde la última llamada a la función **key**, se devuelve el número cero (0).

En modo Unicode, la función key no devuelve teclas como retroceso, Escape, flechas, Mayúsculas, Alt o Control. Sí devuelve las letras en mayúscula y minúscula.

### Nota

    if key = 47 then print key

no dará el resultado esperado, porque llama a key dos veces seguidas y cada vez devolverá un valor distinto. Este código hace lo que quieres:

    a = key
    if a = 47 then print a

### Lista parcial de teclas

|  |  |  |  |  |  |  |  |
|----|----|----|----|----|----|----|----|
| ESC=16777216 | Espacio=32 |  |  |  |  |  |  |
| 0=48 | 1=49 | 2=50 | 3=51 | 4=52 | 5=53 | 6=54 | 7=55 |
| 8=56 | 9=57 |  |  |  |  |  |  |
| A=65 | B=66 | C=67 | D=68 | E=69 | F=70 | G=71 | H=72 |
| I=73 | J=74 | K=75 | L=76 | M=77 | N=78 | O=79 | P=80 |
| Q=81 | R=82 | S=83 | T=84 | U=85 | V=86 | W=87 | X=88 |
| Y=89 | Z=90 |  |  |  |  |  |  |
| Flecha abajo=16777237 | Flecha arriba=16777235 | Flecha izquierda=16777234 | Flecha derecha=16777236 |  |  |  |  |

[Pulsa aquí para ver la lista completa de valores de teclas](https://doc.qt.io/qt-6/qt.html#Key-enum)

### Ejemplo

    #pulsa cualquier tecla
    loop:
    pause 1
    a = key
    print a+"  "+chr(a)
    goto loop

### Ejemplo

    # leer letras Unicode hasta que pulses Control+X
    while true
        k = key(true)
        if k <> 0 then
            print k, chr(k)
            if k = 24 then exit while
        endif
        pause .1
    end while

### Véase también

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Historial

|          |                                                          |
|----------|----------------------------------------------------------|
| 2.0.0.11 | se añadió el argumento opcional de carácter Unicode      |
