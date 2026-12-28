# Imágenes del sitio

Las fotos van en subcarpetas, una por área del sitio:

| Carpeta | Qué contiene |
| --- | --- |
| `landing/` | Hero de la Home |
| `cursos/` | Formaciones y mini galerías de cada curso |
| `instituto/` | Estudio, archivo histórico y equipamiento |
| `director/` | Obra de Omar Perera |
| `staff/` | Retratos del equipo docente, y hoy también el del director |
| `workshops/` | Talleres cortos |
| `galeria/` | Trabajos de alumnos |

## Cómo cargar una foto

**1.** Dejá el archivo en la carpeta y con el nombre que figura en la tabla.

**2.** Abrí `content/imagenes.js`, buscá la **clave** que indica la tabla
y cambiá `archivo: null` por el nombre del archivo:

```js
{
  clave: "heroHome1",
  carpeta: "landing",
  archivo: "herohome1.jpg",   // antes decía null
  ...
}
```

No hay que tocar ningún componente: la foto aparece sola, con la
proporción correcta y optimizada.

Mientras una imagen siga en `null`, en pantalla se ve un recuadro punteado
con su nombre y su medida, para que el hueco no pase desapercibido.

## Antes de subir una foto

- **Formato:** JPG para fotografías. Next las convierte sola a WebP y AVIF.
- **Medida:** la de la tabla es el **mínimo**. Más grande está bien; más
  chico se ve borroso en pantallas buenas.
- **Peso:** exportá con calidad 80–85 y **por debajo de 1 MB**. Next optimiza
  al servir, pero el archivo original igual viaja al repositorio y al deploy.
- **Nombres:** exactamente como figuran en la tabla. Todo en minúscula, sin
  espacios, sin tildes y sin eñes. Windows no distingue mayúsculas pero el
  servidor sí, así que un archivo con mayúsculas anda en tu máquina y falla
  al publicar.
- **Permisos:** para los trabajos de alumnos hace falta autorización. Los del
  Curso Profesional además exigen mencionar al autor, así que anotá el nombre
  en el campo `autor` de `content/imagenes.js`.

## Estado: 40 de 51 cargadas

Faltan once, todas del cliente: cuatro obras del director y las siete del
instituto (estudio, archivo y equipamiento). Las tres claves de respaldo
de las fichas de curso quedan fuera de esta cuenta, como explica
`content/imagenes.js`: hoy esas fichas usan carrusel y no hace falta
pedirlas.

### Hero de la Home

| Dónde va | Clave en el código | Medida mínima | Estado | Qué va ahí |
| --- | --- | --- | --- | --- |
| `landing/herohome1.jpg` | `heroHome1` | 2400×1350 | Cargada | Hero de la Home. Apaisada 16:9, con aire a la izquierda para el titular. |
| `landing/herohome2.jpg` | `heroHome2` | 2400×1350 | Cargada | Hero de la Home. Apaisada 16:9, con aire a la izquierda para el titular. |
| `landing/herohome3.jpg` | `heroHome3` | 2400×1350 | Cargada | Hero de la Home. Apaisada 16:9, con aire a la izquierda para el titular. |

### Director

| Dónde va | Clave en el código | Medida mínima | Estado | Qué va ahí |
| --- | --- | --- | --- | --- |
| `staff/01-omar-perera.jpg` | `directorRetrato` | 1000×1000 | Cargada | Retrato del director. Ideal vertical 4:5; hoy usa el del equipo. |
| `director/directorobra1.jpg` | `directorObra1` | 800×1000 | Cargada | Obra del director. Va en "Obra propia" y además asoma en una esquina del retrato, en la portada. |
| `director/directorobra2.jpg` | `directorObra2` | 800×1000 | Cargada | Obra del director. Va en "Obra propia" y además asoma en una esquina del retrato, en la portada. |
| `director/directorobra3.jpg` | `directorObra3` | 800×1000 | Falta | Obra del director. Solo en "Obra propia" de /director. |
| `director/directorobra4.jpg` | `directorObra4` | 800×1000 | Falta | Obra del director. Solo en "Obra propia" de /director. |
| `director/directorobra5.jpg` | `directorObra5` | 800×1000 | Falta | Obra del director. Solo en "Obra propia" de /director. |
| `director/directorobra6.jpg` | `directorObra6` | 800×1000 | Falta | Obra del director. Solo en "Obra propia" de /director. |

Las dos que ya están tienen su propio título —"Cobertura de prensa" y
"Fotografía de recitales"—. **Para las cuatro que faltan hace falta,
además del archivo, una línea de qué es cada una**: hoy las cuatro
comparten el texto genérico "Fotografía de autoría de Omar Perera".
Alcanza con el nombre corto de la disciplina, como en las fotos de los
cursos.

### Retratos del equipo

| Dónde va | Clave en el código | Medida mínima | Estado | Qué va ahí |
| --- | --- | --- | --- | --- |
| `staff/01-omar-perera.jpg` | `staffOmarPerera` | 1000×1000 | Cargada | Retrato del equipo. Cuadrada 1:1. |
| `staff/02-pablo-brusco.jpg` | `staffPabloBrusco` | 1000×1000 | Cargada | Retrato del equipo. Cuadrada 1:1. |
| `staff/03-manuel-perera.jpg` | `staffManuelPerera` | 1000×1000 | Cargada | Retrato del equipo. Cuadrada 1:1. |
| `staff/04-soledad-pucciarelli.jpg` | `staffSoledadPucciarelli` | 1000×1000 | Cargada | Retrato del equipo. Cuadrada 1:1. |
| `staff/05-cesar-llull.jpg` | `staffCesarLlull` | 1000×1000 | Cargada | Retrato del equipo. Cuadrada 1:1. |
| `staff/06-paula-olivieri.jpg` | `staffPaulaOlivieri` | 1000×1000 | Cargada | Retrato del equipo. Cuadrada 1:1. |

### Instituto

| Dónde va | Clave en el código | Medida mínima | Estado | Qué va ahí |
| --- | --- | --- | --- | --- |
| `instituto/institutoestudio.jpg` | `institutoEstudio` | 2400×1350 | Falta | Apaisada grande, encabeza la página Instituto. |
| `instituto/institutoarchivo1.jpg` | `institutoArchivo1` | 1000×1000 | Falta | Cuadrada. |
| `instituto/institutoarchivo2.jpg` | `institutoArchivo2` | 1000×1000 | Falta | Cuadrada. Foto histórica. |

### Equipamiento (Instituto)

| Dónde va | Clave en el código | Medida mínima | Estado | Qué va ahí |
| --- | --- | --- | --- | --- |
| `instituto/equipo1.jpg` | `equipo1` | 900×1200 | Falta | Vertical 3:4. |
| `instituto/equipo2.jpg` | `equipo2` | 1000×1000 | Falta | Cuadrada. |
| `instituto/equipo3.jpg` | `equipo3` | 1000×1000 | Falta | Cuadrada. |
| `instituto/equipo4.jpg` | `equipo4` | 900×1200 | Falta | Vertical 3:4. |

### Workshops

Las tres las pasó la escuela. Son fotos de referencia del tema de cada
taller, no de una clase suya.

| Dónde va | Clave en el código | Medida mínima | Estado | Qué va ahí |
| --- | --- | --- | --- | --- |
| `workshops/01-edicion.jpg` | `workshopEdicion` | 1600×1280 | Cargada | Apaisada 5:4. Taller de edición. |
| `workshops/02-fotografia-movil.jpg` | `workshopMovil` | 1600×1280 | Cargada | Apaisada 5:4. Taller de fotografía móvil. |
| `workshops/03-emprendedores.jpg` | `workshopEmprendedores` | 1600×1280 | Cargada | Apaisada 5:4. Taller para emprendedores. |

### Trabajos del Curso Inicial

Cada una va dos veces: recortada a 4:5 en la carpeta del curso, que
es la que se ve en el abanico «Aprender haciendo», y entera en
`originales/`, con el mismo nombre, que es la que muestra el visor al
ampliar.

| Dónde va | Clave en el código | Recorte 4:5 | Entera, en `originales/` | Estado |
| --- | --- | --- | --- | --- |
| `cursos/inicial/01-composicion.jpg` | `mini-inicial-1` | 985×1231 | 1844×1231 | Cargada |
| `cursos/inicial/02-fotografia-conceptual.jpg` | `mini-inicial-2` | 1200×1500 | 1611×2048 | Cargada |
| `cursos/inicial/03-manejo-de-camara.jpg` | `mini-inicial-3` | 851×1064 | 852×1064 | Cargada |
| `cursos/inicial/04-desenfoque.jpg` | `mini-inicial-4` | 1071×1339 | 1680×1339 | Cargada |
| `cursos/inicial/05-planos.jpg` | `mini-inicial-5` | 1200×1500 | 1589×1986 | Cargada |
| `cursos/inicial/06-foto-producto.jpg` | `mini-inicial-6` | 1200×1500 | 1260×1600 | Cargada |
| `cursos/inicial/07-salida-fotografica.jpg` | `mini-inicial-7` | 1024×1280 | 1920×1280 | Cargada |
| `cursos/inicial/08-nivel-de-camara.jpg` | `mini-inicial-8` | 1071×1339 | 2006×1339 | Cargada |
| `cursos/inicial/09-iluminacion.jpg` | `mini-inicial-9` | 1200×1500 | 5736×3111 | Cargada |
| `cursos/inicial/10-produccion-tematica.jpg` | `mini-inicial-10` | 1200×1500 | 1522×1902 | Cargada |

### Trabajos del Curso Profesional

Cada una va dos veces: recortada a 4:5 en la carpeta del curso, que
es la que se ve en el abanico «Aprender haciendo», y entera en
`originales/`, con el mismo nombre, que es la que muestra el visor al
ampliar.

| Dónde va | Clave en el código | Recorte 4:5 | Entera, en `originales/` | Estado |
| --- | --- | --- | --- | --- |
| `cursos/profesional/01-retrato-expresivo.jpg` | `mini-profesional-1` | 1200×1500 | 1678×2048 | Cargada |
| `cursos/profesional/02-book.jpg` | `mini-profesional-2` | 1200×1500 | 1501×1875 | Cargada |
| `cursos/profesional/03-retrato-beauty.jpg` | `mini-profesional-3` | 1200×1500 | 2920×2920 | Cargada |
| `cursos/profesional/04-direccion-de-modelo.jpg` | `mini-profesional-4` | 1161×1451 | 2048×1453 | Cargada |
| `cursos/profesional/05-fotografia-publicitaria.jpg` | `mini-profesional-5` | 1200×1500 | 1339×2006 | Cargada |
| `cursos/profesional/06-dominio-de-la-luz.jpg` | `mini-profesional-6` | 859×1074 | 1080×1080 | Cargada |
| `cursos/profesional/07-edicion.jpg` | `mini-profesional-7` | 860×1075 | 864×1080 | Cargada |
| `cursos/profesional/08-fotografia-infantil.jpg` | `mini-profesional-8` | 1021×1276 | 1926×1284 | Cargada |
| `cursos/profesional/09-destaque-tonal.jpg` | `mini-profesional-9` | 1200×1500 | 2048×2048 | Cargada |
| `cursos/profesional/10-fotografia-gastronomica.jpg` | `mini-profesional-10` | 1200×1500 | 1456×2048 | Cargada |

### Galería de alumnos

| Dónde va | Clave en el código | Medida mínima | Estado | Qué va ahí |
| --- | --- | --- | --- | --- |
| `galeria/01-books.jpg` | `galeria-1` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/02-fotografia-macro.jpg` | `galeria-2` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/03-producciones-en-estudio.jpg` | `galeria-3` | 2048×2048 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/04-fotografia-infantil.jpg` | `galeria-4` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/05-iluminacion.jpg` | `galeria-5` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/06-fotografia-publicitaria.jpg` | `galeria-6` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/07-salidas-y-fotografia-nocturna.jpg` | `galeria-7` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/08-fotografia-nocturna.jpg` | `galeria-8` | 1967×1147 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/09-practicas-con-modelos.jpg` | `galeria-9` | 2048×2048 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/10-retrato-beauty.jpg` | `galeria-10` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/11-manejo-de-camara.jpg` | `galeria-11` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/12-cursos-de-edicion.jpg` | `galeria-12` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |
| `galeria/13-control-de-exposicion.jpg` | `galeria-13` | 1080×1080 | Cargada | Trabajo de alumno. Requiere permiso y nombre de autor. |

---

*Esta tabla se genera desde `content/imagenes.js`. Si agregás o sacás claves
ahí, queda desactualizada.*
