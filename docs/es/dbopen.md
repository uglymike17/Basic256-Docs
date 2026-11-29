---
title: "DBOpen"
sidebar_label: "DBOpen"
---

## DBOpen (Instrucción)

### Formato

**dbopen** [nombre_de_archivo](./stringexpressions.md)\
**dbopen** ( [nombre_de_archivo](./stringexpressions.md) )\
**dbopen** [número_de_base_de_datos](./integerexpressions.md) , [nombre_de_archivo](./stringexpressions.md)\
**dbopen** ( [número_de_base_de_datos](./integerexpressions.md) , [nombre_de_archivo](./stringexpressions.md) )

### Descripción

Abre un archivo de base de datos SQLite. Si el archivo no existe, lo crea. Un programa puede tener hasta ocho conexiones a bases de datos a la vez. Si no se indica el número de base de datos, se usa la conexión 0.

### Ejemplo

    #base de datos foo - crea una base de datos, rellena una tabla, abre un conjunto de registros y lee los datos de la tabla.

    # crear un archivo de base de datos nuevo o abrirlo
    dbopen "dbtest.sqlite3"

    # borrar la tabla foo antigua - capturar el error si la base de datos es nueva
    onerror errortrap
    dbexecute "drop table foo;"
    offerror
    # crear y rellenar
    dbexecute "create table foo (id integer, words text, value decimal);"
    dbexecute "insert into foo values (1,'one',3.14);"
    dbexecute "insert into foo values (2,'two',6.28);"
    dbexecute "insert into foo values (3,'three',9.43);"

    # abrir un conjunto de registros y recorrer sus filas
    dbopenset "select * from foo order by words;"
    while dbrow()
        print dbint(0) + dbstring(1) + dbfloat(2)
    end while
    dbcloseset

    # cerrarlo todo
    dbclose
    end

    errortrap:
    # aceptar el error - no mostrar nada - volver a la instrucción siguiente
    return

mostrará

    1one3.14
    3three9.43
    2two6.28

### Permisos

El archivo de base de datos se comprueba. Una base de datos en la carpeta del propio
programa, o por debajo de ella, se abre sin preguntar; una que esté en otro lugar del
ordenador pide permiso al usuario, y la instrucción falla con `ERROR_PERMISSION` si
se deniega.

Abrir una base de datos no le da al programa libre acceso al disco a través de ella:
el archivo que nombra una sentencia `ATTACH DATABASE` o `VACUUM INTO` pasada a
[DbExecute](./dbexecute.md) se comprueba de la misma manera. Consulta [Permisos de archivos y carpetas](./filepermissions.md).

### Véase también

*(Consulta el [índice](./start.md).)*

### Enlaces externos

Puedes encontrar más información sobre las bases de datos en general y sobre SQLite en particular en la [página de SQLite](http://sqlite.org) y en [SQL en Wikipedia](https://es.wikipedia.org/wiki/SQL).

### Historial

|          |                                                          |
|----------|----------------------------------------------------------|
| 0.9.6y   | Nuevo en esta versión                                    |
| 0.9.9.19 | Se añadió la posibilidad de tener 8 conexiones a bases de datos |
