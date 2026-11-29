---
title: "Permisos de archivos y carpetas"
sidebar_label: "Permisos de archivos"
---

## Permisos de archivos y carpetas

### Descripción

Los programas de BASIC-256 se comparten, se descargan y pasan de mano en mano, y a
menudo los ejecuta alguien que no los ha escrito ni los ha leído. Para que un programa
no pueda dañar, borrar o leer a escondidas archivos de otras partes del ordenador, cada
instrucción que nombra un archivo o una carpeta se comprueba antes de ejecutarse.

**Un programa puede usar libremente su propia carpeta.** La carpeta desde la que se
cargó el programa, y todas las carpetas que hay debajo, pertenecen al programa. Crear,
leer, escribir y borrar archivos ahí se hace sin preguntar. La mayoría de los programas
nunca tocan nada más y esto no les afecta en absoluto.

Si se ejecuta desde el IDE, esa carpeta es aquella en la que está guardado el archivo
del programa. Si se ejecuta desde la línea de comandos, es la carpeta en la que estabas
al iniciar BASIC-256.

**Todo lo que está fuera de esa carpeta lo decide el usuario**, no el programa.

### Instrucciones que se comprueban

| Instrucción | Qué se comprueba |
|----|----|
| [Open](./open.md), [Openb](./open.md) | el archivo que se abre |
| [Kill](./kill.md) | el archivo que se borra |
| [MkDir](./mkdir.md) | la carpeta que se crea |
| [ImgSave](./imgsave.md) | el archivo de imagen que se escribe |
| [DbOpen](./dbopen.md) | el archivo de base de datos que se abre |
| [DbExecute](./dbexecute.md), [DbOpenSet](./dbopenset.md) | el archivo que nombra una sentencia `ATTACH DATABASE` o `VACUUM INTO` |

### Instrucciones que no se comprueban

[Read](./read.md), [Readline](./readline.md), [Readbyte](./readbyte.md),
[Write](./write.md), [Writeline](./writeline.md), [Writebyte](./writebyte.md),
[Seek](./seek.md), [Reset](./reset.md), [Close](./close.md), [Eof](./eof.md) y
[Size](./size.md) **no** se comprueban por separado. Todas trabajan sobre un archivo
que [Open](./open.md) ya ha abierto, y la decisión se tomó entonces. A un programa que
escribe diez mil líneas se le pregunta como mucho una vez, al abrir el archivo.

[Exists](./exists.md), [Dir](./dir.md), [Currentdir](./currentdir.md) y
[Changedir](./changedir.md) no leen ni cambian el contenido de ningún archivo y no se
comprueban.

### Cómo se pide el permiso

Cuando se ejecuta en el IDE, un programa que intenta salir de su carpeta abre una
ventana con la ruta completa que quiere usar y tres respuestas posibles:

| Respuesta | Significado |
|----|----|
| No permitir (Don't allow) | La instrucción falla con un error. Es lo que ocurre si se cierra la ventana. |
| Permitir una vez (Allow once) | Esta instrucción sigue adelante. La siguiente vuelve a preguntar. |
| Permitir durante esta ejecución (Allow for this run) | No se vuelve a preguntar nada hasta que el programa se detiene. |

Aquí no hay a propósito ningún "no volver a preguntar": la respuesta más amplia que se
ofrece termina cuando termina el programa.

Una respuesta duradera se establece en **Preferencias**, en la pestaña Avanzado, en
*Permitir archivos fuera de la carpeta del programa*:

| Ajuste | Significado |
|----|----|
| No permitir | Salir de la carpeta siempre falla. |
| Pedir confirmación al usuario | Aparece la ventana de arriba. Es el valor por defecto. |
| Permitir | No se comprueba nada; puede usarse cualquier archivo del ordenador. |

Las Preferencias pueden protegerse con una contraseña, de modo que un colegio o unos
padres pueden fijar este ajuste una vez y dejarlo bloqueado.

Si se ejecuta desde la línea de comandos con `-s` o `--silent`, no hay nadie a quien
preguntar, así que un programa que intenta salir de su carpeta recibe un rechazo.

En la versión para el navegador no se comprueba nada. Los archivos que ve un programa
allí son privados del navegador y de esa página, y para empezar no pueden llegar al
resto del ordenador.

### Conviene saber

**[Changedir](./changedir.md) no mueve el límite.** La carpeta que puede usar un
programa se fija cuando el programa arranca. `changedir` cambia el directorio de
trabajo, así que un nombre de archivo sin ruta se buscará en otro sitio, pero la zona
que el programa puede usar no lo sigue.

**Las rutas se resuelven antes de comprobarse.** `"../../wages.txt"` se resuelve al
archivo real que nombra, y lo mismo ocurre con los accesos directos y los enlaces
simbólicos. Una ruta que sale de la carpeta y vuelve a entrar —por ejemplo
`"pictures/../notes.txt"`— está dentro de la carpeta y se permite.

**Un archivo elegido por el usuario ya está permitido.** Cuando una ruta viene de
[OpenFileDialog o SaveFileDialog](./opensavefiledialog.md), el propio usuario eligió
ese archivo, así que no se pregunta nada más aunque esté en otro lugar del ordenador.
Es la forma limpia de que un programa trabaje con un archivo fuera de su carpeta.

**Un rechazo es un error que el programa puede capturar.** Es
`ERROR_PERMISSION`, número 46, *You do not have permission to use this
statement/function*, y el mensaje nombra la ruta. Un programa al que razonablemente
se le puede decir que no puede poner la instrucción dentro de un bloque
[Try / Catch](./try.md) y continuar.

### Bases de datos

[DbOpen](./dbopen.md) se comprueba, pero eso solo cubre el primer archivo. A SQLite se
le puede pedir que abra más archivos desde una conexión ya abierta, así que el archivo
que nombra `ATTACH DATABASE` o `VACUUM INTO` se comprueba de la misma manera. Adjuntar
una segunda base de datos junto al programa funciona como siempre; adjuntar una que
esté en otro lugar se rechaza.

Dos formas se rechazan directamente en lugar de comprobarse, porque no se puede saber
de antemano lo que harían: un nombre escrito como URI `file:`, que lleva sus propios
ajustes, y un nombre construido con una expresión en lugar de escrito como texto.
`ATTACH DATABASE ':memory:'` no necesita ningún archivo y siempre está permitido.

### Borrar carpetas

No existe una instrucción `rmdir`. Para borrar una carpeta, usa la instrucción
[System](./system.md) para ejecutar la orden que ofrece tu sistema operativo; esa
instrucción se controla aparte con *Permitir la instrucción SYSTEM* en las Preferencias
y está desactivada por defecto. En Windows `rmdir` forma parte del intérprete de
órdenes y no es un programa propio, así que hay que ejecutarlo como
`system "cmd /c rmdir myfolder"`.

### Red

[NetListen](./netlisten.md) solo acepta conexiones de este mismo ordenador, salvo que
se cambie en las Preferencias. Consulta esa página.

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [System](./system.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

Introducido después de la versión 2.2.0.
