# Pendientes

Solo lo que falta. Lo terminado se saca de acá; el historial de lo hecho
está en los commits.

Auditado contra el código, no de memoria. El grueso, al 12/09/2026; la
sección 0 y el anexo, al 20/12/2026.

**Vista previa:** https://fotoevolucion.vercel.app — publicada y
navegable, sin indexar en Google hasta el lanzamiento.

**Seguridad:** las normas del sitio, el CSP directiva por directiva y qué
tocar si se suma un servicio externo están en `seguridad.local.md`, que
es local y no se sube al repositorio.

---

## 0. En qué orden se termina el rediseño

Las once páginas del diseño están rehechas y medidas contra la maqueta.
Lo que queda se hace en este orden, que fijó el usuario el 20/12/2026:

1. **Cerrar el escritorio.** Entran las fotos reales —el usuario las va a
   ir dejando por carpetas, de a poco— y se revisa página por página con
   el material definitivo puesto. Hoy faltan 5 imágenes, todas de
   `/instituto`: el estudio, una clase, y las tres tarjetas de
   beneficios que hoy muestran bocetos. Las 38 de `/director` salieron
   de la maqueta el 26/12/2026, que las traía incrustadas. Todas están con marcador, así que entran sin tocar
   maquetado.
2. ~~Revisar la tipografía de todo el sitio.~~ **Cerrado el
   26/12/2026**: la diseñadora confirmó Archivo y no hubo que cambiar
   nada. Ver abajo.
3. ~~Acomodar todo lo mobile/responsive.~~ **Cerrado el 27/12/2026**,
   sobre el material que hay hoy. Las cinco imágenes de `/instituto`
   que faltan entran en su hueco sin tocar maquetado; si alguna llegara
   con una forma muy distinta a la del boceto, habría que mirar ese
   bloque otra vez.

### Punto 3 — Las etapas del móvil: **terminadas el 27/12/2026**

Las siete etapas están hechas. El trabajo vive en la rama `movil`,
pusheada a `origin/movil`. **Falta publicarlo**: la rama todavía no
toca `main`, que es la que alimenta la vista previa del cliente. La
etapa 1 es la excepción y salió el mismo día, porque no era un arreglo
de pantallas chicas sino uno que vale para todas.

| # | Etapa | Qué se hizo |
|---|---|---|
| 1 | El peso | La portada en móvil bajó de 2406 a 579 KB. Publicada |
| 2 | La escala | Cada bloque recibió su maquetado de móvil. No queda texto del sitio por debajo de 12 px |
| 3 | Bloques sin versión de móvil | Director, galería, staff, abanico y beneficios |
| 4 | El dedo | Ninguna zona de toque por debajo de 36 px |
| 5 | Los botones flotantes | Medido y cerrado sin tocarlos, por decisión del 27/12 |
| 6 | `hover` | Las 72 reglas con `:hover` viven dentro de `@media (hover: hover)` |
| 7 | Repaso | Barrido de las 16 páginas a 390x844, 360x640 y acostado |

**El barrido final no deja novedades.** Lo único que sigue apareciendo,
a propósito:

- Los marcadores de `/instituto`: son los bocetos de las cinco imágenes
  que faltan, no texto del sitio. Se van cuando lleguen las fotos.
- La atribución del mapa, en 11 px: es la letra chica legal que llevan
  todos los mapas, y la licencia pide que esté a la vista.
- El campo trampa del formulario, que está oculto y es para los robots.
- Los dos botones flotantes. **Nada queda tapado de forma permanente**:
  en el fondo de las cinco páginas medidas no hay un solo choque, y lo
  demás se resuelve deslizando. Decisión del usuario el 27/12: el de
  WhatsApp queda como se armó.

**Lo que no hizo falta:** la decisión sobre el abanico de «Aprender
haciendo» quedó resuelta el mismo día —en un teléfono muestra una sola
foto del ancho de la pantalla, con las flechas— así que no hay nada
pendiente ahí.

**Regla de trabajo de esta etapa:** antes de cada cambio se guarda la
huella de la página —el rectángulo de cada elemento, en escritorio y en
móvil— y después se compara. Lo que cambia en escritorio sin que se lo
haya pedido, es un error. Hay que medir primero el ruido: la rueda de
beneficios y los carruseles se mueven solos entre corridas, y esa
diferencia puede ser mayor que la del cambio. La sonda está en el
scratchpad de la sesión.


### Lo que encontró el chequeo móvil

Barrido del 27/12/2026 sobre las 16 páginas, a 390x844 con emulación
táctil, y repetido a 360x640 y acostado a 844x390.

**Lo que ya está bien, y conviene no romper:** ninguna página se corre al
costado en ningún ancho; nada se sale de los bordes; el menú abre con un
botón de 44x44 y enlaces de 66 px de alto; el `viewport` no bloquea el
zoom del visitante; la muesca del iPhone ya está contemplada en la barra
y en las ventanas; los formularios tienen `autoComplete` e `inputMode`
completos; las anclas de `/terminos` tienen `scroll-margin-top`.

**Etapa 1 — el peso.** La portada baja 2406 KB, de los cuales **2014 KB
son 28 imágenes que no pasan por el optimizador**: se sirven crudas, sin
achicar y sin AVIF, el mismo archivo para un teléfono que para un
monitor. A 1,5 Mbps son 12,5 segundos. Vienen de cuatro lugares:
`ElegiTuPlan.module.css` (el fondo `grupo.jpg`, 279 KB), `RuedaBeneficios`
(5 fotos, 184+107+79 KB), `HechoEnClase` (la cinta, 150+86+64+55 KB) y
`FichaOpinion` / `OpinionesPortada` (las fotos de las reseñas,
118+117+110+100 KB). Aparte, `app/icon.png` pesa **85 KB**: es un PNG de
512x512 y es el cuarto archivo más pesado de la portada. El resto de las
páginas van de 419 a 964 KB, que está bien.

**Etapa 2 — la escala.** El diseño mide con una unidad proporcional al
ancho (`--u`), y a 390 px esa unidad vale 0,176: un `calc(var(--u) * 24)`
da 4,2 px. La segunda variante del mismo error es `font-size: min(Xvw,
Ypx)`, que pone techo pero no piso. Son 53 declaraciones que se aplican
en móvil, 43 por debajo de 10 px. Visto en pantalla: las viñetas de
`/cursos` a 3,9 px, el párrafo del director a 4,5, su botón a 4,2, el
«¿Curso o Carrera?» a 4,9, «Elegí tu plan» a 7,3, «Aprender haciendo» a
8,7 y los pies de foto a 9. Concentrado en `curso` (9), `FichaFormacion`
(6), `carrera` (6), `EscenarioStaff`, `DirectorPortada`, `instituto` y
`workshops` (3 cada uno).

**Etapa 3 — los bloques sin versión de móvil.** El del director en la
portada es el peor: está entero en escala de escritorio, con el retrato
enorme y el rótulo «Cristian Castro» cortado y saliéndose de su recuadro.
De paso, esto es lo que hace que `/carrera` baje archivos de 640 px para
dibujarlos a 47: seis veces y media de más, en 22 imágenes.

**Etapa 4 — el dedo.** Entre 15 y 25 zonas de toque por página por debajo
de los 36 px: los 10 enlaces del pie (41x18, en todas), los puntos del
carrusel de cursos (9x9 y 20x7), el «Leer más» de las reseñas (54x20), el
«descargar el temario» del Profesional (220x**9**) y el botón de
trayectoria de `/staff` (181x16). Y entre 7 y 13 pares de cosas tocables
a menos de 8 px una de otra.

**Etapa 5 — los botones flotantes.** WhatsApp y «volver arriba» tapan
cosas que se tocan: una foto del mosaico en `/galeria` (52x52, y dos
botones a la vez cuando el teléfono está acostado), el retrato en
`/staff`, el teléfono en `/contacto` —justo el enlace que uno quiere
tocar— y un «Consultar» en `/cursos/inicial`.

**Etapa 6 — comportamiento.** 31 hojas usan `:hover` y solo 3 lo encierran
en `@media (hover: hover)`: en un teléfono el efecto queda pegado después
de tocar. Tres `height: 100vh` —contacto, el visor y la rueda— que en
móvil saltan cuando aparece y desaparece la barra del navegador; el menú
y las ventanas ya usan `dvh`. Los campos tienen letra de 15 px y Safari
hace zoom solo en cualquier campo por debajo de 16. Y la foto ampliada de
la galería usa 242 px de alto en una pantalla de 844.

**Cómo medirlo, para no perder tiempo:** Chrome en Windows no abre
ventanas de menos de 500 px, así que el ancho hay que emularlo con
`Emulation.setDeviceMetricsOverride`; y hay que recorrer la página antes
de medir, porque los bloques entran con un desvanecido al asomar y lo que
no asomó se mide como invisible.

### Punto 2 — La tipografía: resuelta

**Contestó la diseñadora el 26/12/2026: "siempre Archivo es la
tipografía".** Con eso el punto se cierra **sin tocar nada**: el sitio ya
dibuja todo con Archivo, cuerpo incluido.

Lo que el usuario veía más pesado en el diseño era un defecto de la
maqueta, no nuestro. Diez de sus once hojas declaran
`--body: "Lexend","Helvetica Neue",Arial`, pero el documento nunca carga
Lexend y *Helvetica Neue* no existe en Windows, así que esas diez caen en
**Arial**. Y como Arial no tiene peso 300 —solo Regular y Bold—, el
navegador las dibuja en 400. Nuestro Archivo sí tiene un 300 de verdad, y
se ve más fino. La portada era la excepción: `home.css` ya corregía
`--body` a Archivo, en el bloque rotulado "Medidas y colores tomados del
CSS de Figma".

Los pesos no hace falta revisarlos: la sonda de pintura compara
`fontWeight` elemento por elemento y ya daba igual en todas las páginas.

### Punto 3 — Lo que ya se sabe de móvil

La maqueta tiene **un solo corte, 960 px** (`max-width:960px` para móvil, `min-width:961px` para
escritorio), más tres retoques sueltos que viven solo en la portada —520,
600 y 700 px—. Nuestros módulos ya usan ese mismo corte, escrito
`max-width: 60rem` y `min-width: 60.0625rem`, que son exactamente 960 y
961 px. Pero tenemos **23 bloques contra los 202 del diseño**, así que la
mayor parte del móvil está por escribir. Dos trampas anotadas: en móvil
**el `!important` de la hoja global del diseño no llega**, y vale lo que
dice la hoja de cada página; y Chrome sin ventana **no baja de ~500 px de
ancho**, así que para medir pantallas angostas hay que usar un iframe
dentro de la página de la sonda.

---

## 1. Secuencia de lanzamiento

> **El traspaso va primero. Decidido el 29/12/2026.** La escuela crea sus
> cuentas de GitHub y Vercel, el proyecto se muda ahí, y **recién después
> se apunta el dominio**. Así Omar hace el trámite de nic.ar una sola vez
> y el sitio nace en la cuenta de ellos.
>
> Se evaluó el orden inverso —dominio ya, traspaso después— para que el
> sitio estuviera en vivo esta semana, pero obligaba a mover el dominio
> dos veces y a dejarlo un tiempo en una cuenta personal con plan
> gratuito, que es para uso no comercial.
>
> **Entonces el paso 2 de acá abajo no se ejecuta hasta que esté hecho el
> punto 6, «El traspaso».** Lo de acá sigue siendo la referencia de qué
> hay que hacer y en qué orden, pero el disparador está allá.

Los pasos 1 a 4 van encadenados: cada uno necesita el anterior, y el
primero sigue trabado esperando al cliente, así que hoy no se puede
avanzar por ahí.

**Para destrabar el paso 1 falta una sola cosa, y no es técnica:** que
Omar tenga a mano su Clave Fiscal de AFIP. Con eso se entra a nic.ar y
se cambia la delegación. El resto ya está decidido y medido.

Durante el 29/12/2026 se cerraron las otras dos: la escuela no usa
ninguna casilla del dominio, y lo del hosting de Hostmar dejó de ser
urgente —ver la pregunta 3 del paso 1b—.

El paso 5 es la excepción: no depende del dominio ni de nada técnico y
se puede hacer en cualquier momento. Lo único obligatorio es que esté
listo antes del 6, que es el que abre el sitio a Google.

### Paso 1 — Confirmar cuál es el dominio

**El dominio existe y está en línea.** Consultado el 27/12/2026:
`fotoevolucion.com.ar` responde, con el sitio anterior publicado
—«Curso de Fotografía en Zona Oeste | Escuela Foto Evolución»— sobre
Apache. Así que no hay que comprar nada: hay que apuntarlo.

Todo el sitio nuevo asume ese dominio: el sitemap, las URLs canónicas,
los datos estructurados y el remitente de los mails. El valor por
defecto está en `content/site.js` y se pisa con `NEXT_PUBLIC_SITIO`.

**Cómo está armado hoy, medido:**

| Qué | Dónde |
| --- | --- |
| Registro del dominio | **NIC Argentina**. Todo `.com.ar` se administra ahí, con Clave Fiscal del titular |
| Delegación de DNS | **Hostmar** (`ns3.hostmar.com`, `ns4.hostmar.com`) |
| Sitio anterior | Hostmar, `200.58.111.66`, servidor `c175.dattaweb.com` |
| Correo del dominio | **Existe pero no lo usa nadie.** Hay MX a `mail.` y `mx1.fotoevolucion.com.ar` con un servidor SMTP respondiendo, pero la escuela confirmó el 29/12/2026 que no usa ninguna casilla del dominio |

**Hostmar es Proytec**: `proytec.com.ar` usa los mismos nameservers y el
mismo rango de IPs. Un directorio de terceros da +54 351 441-4873 y
`proytec.com.ar`; **sin verificar**. Ni `hostmar.com` ni `proytec.com.ar`
tienen HTTPS funcionando —el saludo de seguridad falla, no es un
certificado vencido— y sus páginas están casi vacías, sin panel de
clientes visible. Tampoco responde un cPanel estándar en el hosting
(ni el puerto 2083, ni `/cpanel`, ni el webmail en 2096).

**Por eso no conviene entrar al panel de Hostmar aunque aparezca**: si
el acceso es por `http://`, la contraseña viaja sin cifrar.

### Paso 1a — Quién controla el dominio

**Consultado en NIC.ar el 27/12/2026.** El titular es **Omar Aníbal
Perera**, el director de la escuela. El dominio está registrado desde
diciembre de 2018 y **vence el 13 de abril de 2027**.

Esto destraba lo principal: **con la Clave Fiscal de Omar se entra a
nic.ar y se maneja la delegación del dominio sin depender de nadie.**

**El sitio anterior lo hizo un desarrollador que falleció**, así que es
probable que nadie tenga hoy las credenciales del panel de Hostmar.

**De ahí sale el riesgo, y es el que justifica el camino del paso 2.**
Los nameservers del dominio son de Hostmar. Si esa cuenta deja de
renovarse, el dominio **deja de resolver** y se cae todo lo que cuelgue
de él, incluido el sitio nuevo si lo dejamos apuntado ahí. No alcanza
con que el dominio esté al día en NIC.ar.

Por eso, de los dos caminos del paso 2, **conviene el de NIC.ar**: no
es solo para evitar un panel inseguro, es para dejar de depender de una
cuenta de hosting que nadie controla.

**El riesgo se apaga solo al hacer el cambio.** Mientras la delegación
siga en Hostmar hay una ventana abierta, pero se cierra sola con el paso
2. Por eso no hace falta averiguar nada del hosting antes: la respuesta
no cambiaría qué hacemos, solo cuánto apurarse. Lo que conviene es hacer
el cambio pronto.

**Y el correo ya no ata nada.** Mover los DNS no mueve el correo: los
buzones viven en el servidor de Hostmar y dependen de que esa cuenta
esté paga. Eso habría obligado a migrarlos como trabajo aparte, pero la
escuela confirmó el 29/12/2026 que no usa ninguna casilla del dominio,
así que no hay nada que migrar. Los MX se pueden dejar morir con el
hosting viejo.

**Una fecha para no perder de vista:**

- **13/04/2027** — vence el dominio en NIC.ar. Lo renueva Omar con su
  Clave Fiscal. Si se vence, se pierde.

Antes había una segunda, sin confirmar: hasta cuándo está pagado el
hosting de Hostmar. Dejó de importar, por lo de acá arriba.


### Paso 1b — Lo que hay que preguntarle a la escuela

1. ~~¿Usan algún correo que termine en `@fotoevolucion.com.ar`?~~
   **Resuelto el 29/12/2026**: no usan ninguno. Era la pregunta que
   decidía el camino del paso 2, así que el dominio se puede mover sin
   cuidado por el correo.

   Verificado además que no quede ninguna dirección del dominio dando
   vueltas: el sitio anterior publica una sola dirección,
   `escuelafotoevolucion@gmail.com`, y el sitio nuevo usa
   `web@fotoevolucion.com.ar` solamente como remitente —el `reply_to`
   de los dos formularios apunta al visitante que escribe, así que
   nadie necesita recibir nada ahí—. Queda sin revisar lo que esté
   impreso en tarjetas o cargado en la ficha de Google, que es lo único
   que no se puede medir desde acá.
2. ~~¿A nombre de quién está el dominio?~~ **Resuelto el 27/12/2026**:
   está a nombre de Omar. Lo que falta es que tenga a mano su Clave
   Fiscal de AFIP, que es con lo que se entra a nic.ar.
3. **¿Quién paga el hosting de Hostmar y hasta cuándo está pagado?**
   **Ya no es urgente, y no va en el mensaje a Omar. Lo sacó el usuario
   el 29/12/2026 y tiene razón.** Era urgente mientras el plan contemplaba
   dejar el DNS en Hostmar: ahí el dominio dependía de esa cuenta y si
   caía, dejaba de resolver. Con la delegación yendo a Vercel, Hostmar
   deja de importar apenas se haga el cambio del paso 2, y el riesgo que
   queda —que la cuenta caiga antes— se resuelve haciendo el cambio
   pronto, no preguntando.

   **Dónde sí sirve: después de migrar.** Si la escuela está pagando ese
   hosting todos los meses, una vez que el sitio nuevo esté andando lo
   puede dar de baja y ahorrarse la plata. Esta pregunta se hace ahí,
   junto con el paso 2b, no antes.

   El dato de contexto, para cuando llegue el momento: el desarrollador
   que hizo el sitio anterior falleció, así que puede que lo pagara él y
   que nadie tenga las credenciales. La vía más rápida para averiguarlo
   es que busquen «hostmar», «proytec» o «renovación» en el correo de la
   escuela.
4. **¿Cuál es el correo bueno de cara al público?** El sitio anterior
   publica `escuelafotoevolucion@gmail.com` —medido el 29/12/2026: es la
   única dirección que aparece en toda la página— y el nuevo usa
   `foto-escuela@hotmail.com`. Son dos direcciones distintas. Ahora que
   el correo del dominio quedó descartado, esta es la única pregunta
   abierta sobre correo, y decide dos cosas: qué dirección se publica en
   el sitio (`content/site.js`) y a dónde llegan los formularios
   (`CONTACTO_DESTINO` e `INSCRIPCION_DESTINO`, que son variables de
   entorno y se cambian sin tocar código).

### Paso 2 — Apuntar el dominio a Vercel

En el panel de Vercel, agregar el dominio al proyecto. Vercel muestra
ahí los valores exactos: los nameservers si el dominio se delega a
Vercel, que es el camino elegido, o la IP si el DNS queda en manos de
otro. **Los dos varían según el proyecto** —la IP suele ser
`76.76.21.21` y los proyectos nuevos reciben otra—, así que se usan los
del panel y no los de un tutorial.

Hasta que propague, el sitio sigue respondiendo por
`fotoevolucion.vercel.app`. El certificado HTTPS lo emite Vercel recién
cuando el DNS ya apunta, así que es normal ver un aviso de seguridad
por unos minutos.

**Había dos caminos y la pregunta 1 decidía cuál. Ya está decidido: va
el de NIC.ar, delegando a Vercel.**

La única razón del camino corto era no tocar el correo del dominio. Si
nadie lo usa, esa razón no existe, y queda en pie la otra: mientras la
delegación siga en Hostmar, el dominio depende de una cuenta de hosting
que nadie controla y que nadie sabe hasta cuándo está paga.

**Y la zona va en Vercel, no en Cloudflare. Lo decidió el usuario el
29/12/2026.** La recomendación de Cloudflare se apoyaba en que copia
sola los registros que ya existen, el correo incluido; sin correo que
conservar, esa ventaja se cae y queda una cuenta de más que administrar.
Lo que se resigna es tener el DNS separado del hosting: si algún día el
sitio se va de Vercel, hay que volver a cambiar la delegación en nic.ar
en vez de tocar un registro. El usuario lo dio por aceptable.

El camino corto queda anotado abajo por si Omar no consigue la Clave
Fiscal y hay que salir del paso igual.

#### Qué hay que tocar en nic.ar, según el instructivo oficial

Consultado el 29/12/2026 en
`https://nic.ar/es/ayuda/instructivos/delegacion-de-dominios` y en la FAQ
de `https://nic.ar/es/ayuda/faq`. **Los nombres de abajo son los
oficiales**, no los de un blog: los tutoriales de agencias se contradicen
entre sí en cómo se llama cada botón.

1. Entrar a `nic.ar` y tocar **INGRESO**. Lleva a Trámites a Distancia.
2. Elegir **«N° de CUIT/CUIL y Clave Fiscal»**. Pide **Clave Fiscal
   nivel 2 o superior**; con nivel 1 no alcanza y hay que subirlo en
   ARCA. La otra opción, «ID y Contraseña», es solo para no residentes.
3. En la **Lista de dominios**, el botón **Delegar** del dominio.
4. **Agregar una nueva delegación**, cargar los dos nameservers de
   Vercel, **Guardar**.
5. **Ejecutar Cambios**. Sin ese clic no se aplica nada: guardar las
   filas no alcanza.

**Tres cosas para no tocar ni confundir:**

- **Autodelegar** es para cuando el servidor de DNS vive dentro del
  mismo dominio (`ns1.fotoevolucion.com.ar`) y pide cargar la IP a mano.
  **No es nuestro caso**: los de Vercel son `vercel-dns.com`.
- **Transferir** es cambio de titularidad, no de DNS. La propia FAQ
  aclara que al transferir «los datos de la Delegación permanecen
  intactos». No va por ahí.
- Los campos de **IPv4 e IPv6 van vacíos**. Solo se completan en el caso
  de Autodelegar.

**Datos sueltos del trámite:** exige **mínimo dos DNS**, es **gratis**, y
NIC dice que el dominio «puede demorar hasta una (1) hora en activarse».

**Lo que la fuente oficial no aclara:** si NIC valida que los
nameservers ya respondan por el dominio antes de aceptar el cambio. No
lo dice ni el instructivo ni la FAQ. Por las dudas **el orden va igual**:
primero el dominio agregado en Vercel, después la delegación en nic.ar.
Si NIC valida, así pasa; si no valida, igual evita el rato en que el
dominio apunta a un lado que todavía no lo conoce.

**Y el dato que falta para poder hacerlo:** los dos nameservers salen
del panel de Vercel recién cuando el dominio está agregado al proyecto.
Hasta que ese paso no esté hecho, el mensaje para Omar no se puede
completar.

**Camino corto, sin tocar NIC.ar.** Pedirle a Hostmar por mail que
cambie, en la zona de `fotoevolucion.com.ar`:

- el registro **A** de `@`, a la IP que indique Vercel;
- **www**, por CNAME al destino que indique Vercel;
- **borrar el registro AAAA** (`2800:6c0:2::9b`). Esto es obligatorio:
  Vercel no soporta IPv6 desde DNS de terceros y la verificación falla
  si queda. Es el detalle que hace fallar una migración bien hecha;
- los MX y `mail`/`mx1` da igual si quedan o no: no los usa nadie.

El pedido tiene que salir del titular o estar autorizado por él.

**Camino largo, desde NIC.ar. Es el elegido.** Sirve para dejar de
depender de Hostmar. NIC.ar **no guarda los registros**: guarda a quién
se le delegan los DNS. Así que desde ahí no se edita el registro A,
pero sí se le puede sacar la delegación a Hostmar.

Se delega a **Vercel**, que hace de DNS del dominio además de servir el
sitio. Los nameservers los muestra el panel al agregar el dominio.
Medido el 29/12/2026, los genéricos son `ns1.vercel-dns.com`
(`198.51.44.13`) y `ns2.vercel-dns.com` (`198.51.45.13`), pero **hay que
usar los que indique el panel y no estos**: algunos proyectos reciben un
par distinto.

Vercel **no copia nada de la zona vieja**: arranca vacía. Esa es la
diferencia con Cloudflare, y acá juega a favor, porque de la zona vieja
no se quiere conservar casi nada. Lo único que hay que cargar a mano es
el TXT de Google, que está más abajo, y más adelante los de Resend en el
paso 3.

Los MX, `mail` y `mx1` **simplemente no se cargan**, y con eso
desaparecen. Dejar el dominio sin ningún MX es lo correcto acá: el que
escriba a una dirección del dominio recibe un rebote claro en vez de que
el mail caiga en una casilla que nadie lee. Existe el MX nulo de la RFC
7505 para declararlo explícito, pero **no conviene usarlo**: está pensado
para dominios que tampoco envían, y este envía los formularios desde
`web@fotoevolucion.com.ar`.

El registro A y el AAAA tampoco se cargan a mano: con el dominio
delegado a Vercel, los maneja Vercel solo cuando el dominio está
agregado al proyecto. El problema del AAAA del paso corto —que Vercel no
soporta IPv6 desde DNS de terceros— **no aplica por este camino**,
porque el DNS deja de ser de terceros.

**Regla de oro: primero se arma la zona nueva completa y se verifica,
después se cambia la delegación en NIC.ar.** Nunca al revés: si se
cambia primero, hay un rato sin sitio.

**Un registro que sí hay que copiar.** Medido el 29/12/2026, la zona
actual tiene un `google-site-verification` en TXT:

```
google-site-verification=h1pRo9wjrfRw39Py9tXNXWAf3XOZG8Y66jvr2BPlAPg
```

Eso es una verificación de propiedad del dominio ante Google, casi
seguro de Search Console —no es Workspace: los MX apuntan a Hostmar, no
a Google—. Si se borra, la cuenta que la tenga pierde la propiedad
verificada, y eso pega justo en el paso 6, que es el que abre el sitio a
Google. **Hay que cargarlo a mano en la zona de Vercel**, que arranca
vacía: no cuesta nada y puede estar sosteniendo un Search Console o una
ficha de Google que la escuela usa. Si al final resulta que era del
desarrollador anterior, se borra después, sin apuro.

**Los registros de la zona actual, medidos el 29/12/2026, y qué pasa con
cada uno por el camino elegido:**

| Tipo | Valor | Qué hacer |
| --- | --- | --- |
| NS | `ns3.hostmar.com`, `ns4.hostmar.com` | Se reemplazan en NIC.ar por los de Vercel |
| A `@` | `200.58.111.66` | No se carga: lo maneja Vercel solo |
| AAAA `@` | `2800:6c0:2::9b` | No se carga, y desaparece |
| MX | `mail.` (0) y `mx1.fotoevolucion.com.ar` (20) | No se cargan: no los usa nadie |
| TXT SPF | `v=spf1 include:comp.hostmar.com -all` | No se carga. En su lugar va el de Resend, en el paso 3 |
| TXT Google | `google-site-verification=h1pRo9…` | **Se copia tal cual** |

### Paso 2b — Antes de cortar

- **No dar de baja el hosting anterior** hasta confirmar que todo anda.
  Ya no es por el correo —no lo usa nadie—, es para poder volver atrás
  si el cambio sale mal.
- El día del cambio **el sitio anterior deja de verse y aparece el
  nuevo**. Es un corte visible: conviene avisarle a la escuela y elegir
  el momento.
- El sitio anterior está indexado en Google. Antes del cambio conviene
  revisar qué direcciones tiene publicadas, para que las que anden dando
  vueltas no caigan en un error.
- **Y después, con todo andando: preguntar quién paga el hosting de
  Hostmar.** Una vez migrado no hace falta para nada, así que si la
  escuela lo está pagando lo puede dar de baja y ahorrarse esa plata. La
  pregunta va acá y no antes; el detalle está en la pregunta 3 del paso
  1b.


### Paso 3 — Configurar Resend

No se puede antes del paso 2: Resend verifica el **dominio del
remitente**, y el sitio envía desde `web@fotoevolucion.com.ar`.

1. Crear la cuenta en Resend.
2. Dar de alta el dominio y cargar los registros DNS que pida (SPF y
   DKIM). Son distintos de los de Vercel; conviven sin problema.
3. Esperar a que Resend marque el dominio como verificado.
4. Generar la API key.

**No es problema del Hotmail.** La verificación aplica al remitente,
nunca al destinatario. El correo de la escuela puede seguir siendo el
que es.

**Las dos trampas que salieron al revisar el dominio el 27/12/2026 ya
no son trampas. Quedan anotadas con el motivo:**

- **Solo puede existir un registro SPF por dominio**, y el dominio ya
  tiene uno: `v=spf1 include:comp.hostmar.com -all`, medido el
  29/12/2026. Si se agregara un segundo SPF para Resend se romperían los
  dos. Pero como la zona nueva se arma de cero en Vercel y el correo
  de Hostmar no se copia, ese SPF **no se combina: se reemplaza** por el
  de Resend y listo. Lo que no hay que hacer es arrastrar el viejo.
- **A dónde van las respuestas.** El sitio envía desde
  `web@fotoevolucion.com.ar`, una casilla que nadie lee. **Ya está
  resuelto en el código**: los dos formularios mandan
  `reply_to` con el correo del visitante que escribió, así que cuando la
  escuela le da «responder» a una notificación le contesta directamente
  a la persona, no a la casilla del dominio. Está en
  `app/api/contacto/route.js` y `app/api/inscripcion/route.js`.

### Paso 4 — Cargar las variables de entorno en Vercel

Las seis, en Project Settings → Environment Variables. Los nombres están
en `.env.example`.

| Variable | Qué es |
| --- | --- |
| `NEXT_PUBLIC_SITIO` | El dominio definitivo, con `https://` y sin barra final |
| `NEXT_PUBLIC_WHATSAPP` | El número de la escuela, solo dígitos con código de país |
| `RESEND_API_KEY` | La clave del paso 3 |
| `CONTACTO_DESTINO` | A dónde llegan las consultas |
| `INSCRIPCION_DESTINO` | A dónde llegan las inscripciones |
| `NEXT_PUBLIC_INDEXAR` | Se deja **sin cargar** hasta el paso 6 |

Después de cargarlas hay que volver a desplegar: las variables se leen en
tiempo de compilación, no de ejecución.

### Paso 5 — Sacar los textos de prueba

*No depende de los anteriores. Se puede hacer hoy.*

Son dos, y ninguno puede quedar a la vista el día del lanzamiento.

*No cuenta como tercero, pero conviene tenerlo presente:* **el estado de
cupo de cada turno es de muestra**, puesto para ver los tres colores. El
cliente los ajusta él mismo una vez publicado, así que no hace falta
pedírselos antes —pero sí avisarle que lo que se ve hoy no es la
disponibilidad real—. Confirmado el 26/12/2026. Está marcado en
`content/horarios.js`.

**a) Las bios del staff.**

**Cinco** de los seis integrantes tienen un texto que empieza con "Bio de
prueba", cargado para ver el diseño. Hay que reemplazarlo por las bios
reales o quitarlo. Está marcado con un aviso en `content/personas.js`.

Omar ya no está en esa lista: su bio real se cargó el 09/09 a partir de
su CV, y son 48 palabras.

Desde que `/staff` sigue el diseño nuevo, tiene **226 palabras de
contenido propio** —323 contando la navegación y el pie, que se repiten
en todas las páginas—. Eran 351: el diseño no trae el bloque "Cómo
trabaja el equipo" que tenía la versión anterior.

De esas 226, **125 son los cinco textos de prueba**. Quitarlos sin
reemplazo deja la página en 101, que para Google no es nada. **Con las
bios reales el problema se resuelve solo**; sacarlas en seco dejó de ser
una salida razonable, porque ahora son más de la mitad de lo que la
página dice.

Las seis fichas están todas en el documento que llega al navegador,
aunque se vea una: el carrusel las muestra de a una, no las esconde de
Google.

De paso se fueron los dos enlaces internos que esa página le daba a
`/galeria` y a `/cursos`: hoy el cuerpo de `/staff` solo enlaza a
`/director`. Es lo que pide el diseño. Si al final hace falta recuperar
ese enlazado, el lugar natural es el pie o la ficha de cada integrante,
no un bloque que el diseño no tiene.

Los números salen de contar el HTML que genera `next build`, no los
archivos de contenido: así incluyen también el texto que los componentes
escriben a mano.

**b) El aviso de días y horarios del Curso Profesional.**

La ficha del Profesional muestra la sección "Días y horarios" con un
recuadro punteado que dice *"Pendiente: faltan los días y horarios de
este curso"*. **Lo ve cualquiera que entre.**

Está así a propósito: con la sección siempre presente, las dos fichas de
curso tienen la misma estructura y el fondo de Certificación deja de
cambiar de una a la otra. Antes la sección aparecía solo si el curso
tenía horarios, y eso hacía que la página se viera distinta según un dato
que todavía no llegó.

Si los horarios llegan antes del lanzamiento, el aviso **desaparece
solo**: alcanza con cargarlos en `content/horarios.js`. Si no llegan, hay
que reemplazar ese texto por una línea neutra —algo como "consultanos por
los días disponibles"— antes de abrir el sitio a Google.

### Paso 6 — Habilitar la entrada a Google

Recién cuando los cinco anteriores estén hechos: cargar
`NEXT_PUBLIC_INDEXAR=true` en Vercel y volver a desplegar.

Eso cambia dos cosas a la vez: el `robots.txt` pasa de bloquear todo a
permitir, y las páginas dejan de mandar `noindex, nofollow`. Ver
`lib/indexacion.js`.

### Paso 7 — Comprobar, ya publicado

- **Los dos formularios**, mandando uno de prueba de cada uno y
  confirmando que llega. Es lo único que no se puede probar antes.
- **El sitemap**, entrando a `/sitemap.xml`: tienen que salir 13 URLs con
  el dominio nuevo, no con el de Vercel.
- **Search Console**: dar de alta la propiedad y enviar el sitemap.
  Ojo que el dominio ya trae un `google-site-verification` desde antes
  —ver el paso 2—, así que puede haber una propiedad verificada en una
  cuenta de Google que no es la de la escuela. Si la propiedad nueva se
  da de alta con la cuenta de la escuela, lo más limpio es verificarla
  por su propio método y no apoyarse en ese registro viejo.
- **La ficha de Google Business**: que apunte al dominio nuevo.
- **HSTS con `preload`**, una vez que el dominio esté firme y andando.
  Hoy va sin eso a propósito, porque inscribe el dominio en una lista que
  los navegadores traen de fábrica y salir lleva meses. Ver
  `seguridad.local.md`.

---

## 2. Falta contenido del cliente

### Pedido el 29/08, en un solo mensaje

| Qué | Por qué importa |
| --- | --- |
| **Bios de los cinco docentes** | Es el paso 5a del lanzamiento. La de Omar ya está; faltan las otras cinco. Sin ellas hay que sacar los textos de prueba y `/staff` queda en 101 palabras, que no es nada. |
| **Días y horarios del Curso Profesional** | Es el paso 5b del lanzamiento. Sin ellos, su página muestra un aviso de dato pendiente en lugar de la tabla —visible para cualquiera— y el formulario pide el horario a mano en vez de ofrecer un desplegable. |
| **Duración y modalidad de los tres workshops** | Sus tarjetas muestran la chapa de «Próximamente» y un botón que pide aviso por WhatsApp. Con fechas, pasan a anunciar cuándo empiezan. |
| **Fechas de inicio de cada camada** | Es una de las dos preguntas frecuentes que no podemos responder. |
| **Que Omar revise las descripciones de los dos cursos** | La del Profesional dice "orientado a quienes buscan convertir la fotografía en su profesión" y **es incorrecta**: el curso no es solo para eso. |
| **Que Omar valide la agrupación de los temarios** | Los 50 temas son textuales; los cinco bloques de cada curso los armamos nosotros. |
| **El Instagram de Paula Olivieri** | Los otros cinco están. |
| **Fotos propias de la carrera** | Su carrusel usa las que eligió la diseñadora en la maqueta, traídas el 26/12/2026. El cliente lo dio por cerrado. Si algún día hay fotos propias de la carrera, mejor; no hace falta pedirlas. |

### Las imágenes que faltan

Con carpeta y nombre exacto en
[`public/images/README.md`](public/images/README.md).

- **Instituto** — el estudio y una clase: **2 fotos**.
- **Instituto, tarjetas de beneficios** — 3 fotos: estudio equipado,
  acompañamiento docente y apuntes. Las de hoy son bocetos.

*Lo que falta son cinco fotos, todas de Instituto. Eran once, después
seis, y el 26/12/2026 bajaron a dos renglones; el 28/12/2026 se cerró el
tercero, las diez del Curso Profesional, cuando la escuela las pasó a
tamaño original.* El salto
grande fue descubrir que **la maqueta traía incrustadas casi todas las
fotos del diseño**: de ahí salieron las 38 de `/director` —35 premios,
tres retratos y el retrato propio de Omar— y las ocho de los
encabezados de curso. No había que pedírselas a nadie.

*También se cayeron las cuatro "obras de Omar" que figuraban acá: el
diseño de diciembre no tiene sección de obra propia en `/director`, así
que esas fotos ya no van a ningún lado. Sus claves se borraron del
registro.*

*Los dos huecos que quedan sin pedir —`cursoInicial` y
`cursoProfesional`— son respaldos de las fichas que hoy usan carrusel.
No hace falta pedirlos. Y la carrera ya no necesita fotos propias: el
diseño le arma el abanico con las veinte de los dos cursos, y las
tarjetas de cada año con las del encabezado de su curso.*

### Preguntado, esperando respuesta

*Nada. La última que quedaba —el orden y los textos de los beneficios—
la contestaron el 26/12/2026 y ya está aplicada. Queda abajo, en lo
cerrado.*

### Sin pedir todavía

- **Los textos de WhatsApp de las otras nueve páginas.** El 12/09 pasaron
  los cinco de la portada y ya están cargados. Pero la barra, el flotante
  y el pie aparecen en las diez páginas: en el resto siguen con el texto
  anterior, que dice desde qué página se escribe pero es el mismo para los
  tres botones. Faltan los de Cursos, Carrera, Workshops, Galería, Staff,
  Instituto y Contacto. La estructura ya está hecha, es solo cargar los
  textos.

- **Acortar el rol de Manuel Perera.** "Fotógrafo profesional y
  administrador general" es el único que se parte en dos líneas y obliga
  a reservar el doble de alto en las seis fichas. Con algo tipo
  "Fotógrafo y administrador" se recuperan unos 20px por tarjeta. Es una
  mejora de diseño, no un bloqueante.

- **Qué diferencia a la Carrera.** La página tiene el mapa de los dos
  años, que muestra la progresión de un nivel al otro, pero sigue sin
  haber un argumento que aplique solo al recorrido completo. Falta
  averiguar si existe alguno: ¿hay descuento por anotarse a los dos años
  juntos? ¿prioridad de cupo para el segundo? ¿sigue el mismo grupo?
  ¿hay acompañamiento de portafolio a lo largo de los dos años? Si no
  existe ninguno, la Carrera no es un producto sino una forma de contar
  el recorrido, y convendría que sea una sección dentro de `/cursos` en
  lugar de una página propia.

### Cerrado, no hace falta volver a preguntar

- **El orden y los textos de los cinco beneficios.** Preguntado el
  18/12/2026, contestado el 26/12. La escuela fijó este orden:
  certificación, préstamo de equipos, estudio equipado, apuntes propios
  y acompañamiento docente. No es el del diseño, que pone el estudio
  segundo y el préstamo tercero. De los cinco textos cambiaron dos, los
  dos para más corto: préstamo pierde la frase sobre cursar sin equipo
  propio, y estudio la del portfolio. Está aplicado en
  `content/beneficios.js`, que solo lee la rueda de la portada.

  **Las cuatro tarjetas de `/instituto` siguen con el orden del
  diseño** —certificación, estudio, acompañamiento, apuntes—, porque
  son otra lista y la escuela habló de la rueda. Si conviene que vayan
  en el mismo orden, es un renglón.
- **La chapa «Aprovechá 56% OFF en la inscripción».** Vigente y
  publicada: confirmado el 26/12/2026. Vive en `content/courses.js`;
  vaciar el campo `promo` la saca de la página cuando el descuento
  termine.
- **Los precios no se publican.** Confirmado el 29/08.
- **El Curso Inicial Avanzado no se publica**, es manejo interno. Ya está
  bien resuelto: su página de inscripción existe pero no se indexa ni se
  enlaza desde ningún lado, así que solo llega quien recibe el link de la
  escuela.
- **Especialización**: dejaron de darlo. No se toca hasta que avisen si
  vuelve.

De las cuatro preguntas frecuentes que no podíamos responder, esas dos se
cerraron y las otras dos se destraban con datos que ya están en el pedido
del 29/08. Anotadas en `content/faq.js`.

---

## 3. Falta del diseñador

**Consultado el 20/12/2026**, por WhatsApp al cliente, que se lo pasa a
ella. El mensaje está en el anexo, al final.

**Contestó el 26/12/2026, y las tres quedaron hechas:**

- **La tipografía:** "siempre Archivo es la tipografía". No hubo que
  cambiar nada; ver sección 0, punto 2.
- **La barra:** "la barra es transparente, el subrayado va acompañado de
  la tipografía con la variable en black. Cuando no está subrayada es
  medium y contacto está en black". **Transparente es el vidriado**, el
  glassmorphism que ya tienen diez de las once páginas; no es quitarle
  el fondo. Los pesos ya eran los que pide: 900 el activo y el de
  contacto, 500 el resto, así que ahí no había nada que hacer.

  Leído el diseño hoja por hoja: las once declaran la misma píldora
  negra de base —`background:#0d1013cc` con `blur(8px)`— y **diez la
  pisan después con el vidrio**. La portada es la única sin esa regla,
  así que se quedó con la base: de ahí que su barra sea negra y la de
  las otras diez, vidriada.

  **Decidido el 26/12/2026: queda así.** El usuario eligió no tocar la
  portada. La barra sigue copiada tal cual la escribió la diseñadora, y
  la inconsistencia —al pasar de la portada a cualquier otra página la
  barra cambia de aspecto— se mantiene a sabiendas.
- **El color de `/staff`:** "que eso lo unifique nomás". El texto sobre
  celeste pasa de `#262B30` a `#002337`, el mismo del resto del sitio.

**Lo del logo no se insiste**, por decisión del usuario el 20/12: fue en
el mismo mensaje, pero si no lo contestan, no se vuelve a pedir. Nada de
eso frena el lanzamiento —el icono de la pestaña ya funciona con el
`Logo.png` recortado y el sitio usa el `#47AEE9` del documento de
paleta—, así que queda anotado como mejora y nada más:

- **La camarita plana**, para el icono de la pestaña. Es lo único que
  falta del material gráfico: el 19/12 revisé la carpeta `recursos/`
  entera —logos, personaje e íconos— y todo lo demás ya está en uso. Ver
  `recursos/LEEME.md`. El 31/08 se puso
  `Logo.png` recortado, así que hay icono y se ve bien; pero sigue siendo
  el render 3D, y la sombra y el resplandor a 32 píxeles se convierten en
  manchas grises. Con una versión plana mejora. La imagen para compartir
  por WhatsApp sí está resuelta.
- **Los logos en SVG**, para que se vean nítidos en cualquier pantalla.
- **Confirmar el celeste.** El documento de paleta dice `#47AEE9` pero
  los archivos usan otros tres valores. Hoy el sitio usa el del
  documento, así que el logo y los botones no coinciden del todo.
- **El texto sobre el celeste, en `/staff`, es otro.** En todo el sitio el
  texto de un botón celeste es la tinta azulada `#002337`; en `/staff` el
  diseño usa el negro de las franjas, `#262b30`. Está copiado tal cual. La
  diferencia casi no se ve, pero son dos colores distintos para lo mismo:
  falta saber si es a propósito.

---

## 4. Decisiones pendientes

| Decisión | Qué implica |
| --- | --- |
| **El gris secundario no pasa contraste** | `--texto-suave` es `#7a848d` y sobre el fondo claro da **3,20:1**, cuando la norma pide 4,5. Lo usan **27 reglas en 16 archivos**. El primer valor del mismo tono que pasaría es `#636b72`, con 4,56:1 — pero eso es salirse de la paleta del cliente, que fue una instrucción explícita. |
| **El celeste sobre fondo claro tampoco pasa** | `#47aee9` sobre `#e8ecee` da **2,08:1**. Lo llevan los eyebrows y las etiquetas de dato (DURACIÓN, CURSADA, MODALIDAD), que son chicas y en mayúsculas, así que no entran en la excepción de texto grande. Sobre fondo oscuro no hay problema: ahí da 5,78:1. Mismo dilema que el gris: el color es el que pidió el cliente. Conviene decidirlo a conciencia y no por omisión. |
| **Sumar una pregunta sobre precios** | Ahora que sabemos que no se publican, conviene una que diga "consultá por WhatsApp y te pasamos los valores". Hoy no hay ninguna, y "cuánto sale" es la duda número uno: mejor responderla derivando que dejarla en silencio. |
| **Nombrar los partidos vecinos en el resto de los textos** | Ituzaingó, Haedo y Ramos Mejía ya están en los datos estructurados y también en el texto visible de `/galeria`. Falta decidir si conviene nombrarlos además en la portada, `/cursos` o `/contacto`. Sería una frase honesta, no páginas por localidad. |
| **Duplicados en los Términos** | En "Curso inicial" y "Curso inicial avanzado" los puntos 6 y 7 son idénticos; en "Curso profesional", el 16 y el 17. Se muestran tal cual: no corregimos un texto legal por nuestra cuenta. |
| **Encabezado de los Términos** | Los tres dicen *"completá solo cuando vayas a ¡Realizar el pago!"*, pero la web no procesa pagos. |
| **Términos en `noindex`, política no** | Los Términos no se indexan y la Política de Privacidad sí. Si los Términos se van a poder leer desde el pie, conviene que Google los vea. Decidir junto con la revisión legal. |
| **Revisión legal** | La política de privacidad describe con exactitud lo que el sitio hace, pero hay datos sensibles de por medio. |
| **Texto corto en tres páginas** | `/galeria` tiene 91 palabras de texto visible, `/contacto` 145 y `/workshops` 169. Medido el 29/12/2026. Para Google es poco: una página casi sin texto le cuesta entenderla y posicionarla, por buenas que sean las fotos. No es un error y el diseño es el que es, así que la salida sería sumar un párrafo que aporte —en `/galeria`, por ejemplo, contar qué tipo de trabajo es cada serie y en qué materia se hizo—. Decisión de contenido, no de código. |
| **Al compartir, siempre se ve el logo** | La imagen de vista previa es la misma en las quince rutas: el logo sobre negro, generada en `app/opengraph-image.js`. Funciona, pero siendo una escuela de fotografía una foto real convertiría mejor, y pesa porque la escuela manda los enlaces de inscripción por WhatsApp todo el tiempo. Next permite una imagen por ruta; lo que falta es decidir qué foto va en cada una. |
| **Las estrellas de Google en los datos estructurados** | El `aggregateRating` declara 4,9 con 153 opiniones. El dato es real: sale de la ficha de Google. Lo discutible es el origen. Google pide que las opiniones marcadas en un sitio se hayan recogido **en ese sitio**, y estas se recogieron en Google Maps, así que esto entra en lo que llama opiniones de terceros. Lo más probable es que simplemente lo ignore y no pase nada. Las dos salidas: sacarlo, y perder la chance de que el resultado muestre estrellas; o dejarlo, asumiendo que puede no servir de nada. Está en `lib/structured-data.js`, con el dato en `content/reviews.js`. Encontrado el 29/12/2026 revisando SEO. |
| **La especialidad de Omar, escrita de tres formas** | En `content/personas.js` figura como "Director de la escuela y fotógrafo profesional" en el objeto del director y como "Director y fotógrafo profesional" en la ficha del equipo. Hay una **tercera copia** en el `alt` de `directorRetrato`, en `content/imagenes.js`, que repite a mano la segunda y lleva un comentario avisando que hay que cambiar las dos juntas. No rompe nada, pero es la misma persona descripta distinto en tres lugares. Decidida la redacción, conviene que salga de un solo lado. |

---

## 5. Deuda técnica

Nada de esto rompe el sitio hoy. Está anotado para que no se pierda.

| Qué | Estado |
| --- | --- |
| **Dos vulnerabilidades en PostCSS** | Entra como dependencia de Next 15.5.24. Verificado el 10/09 con `npm audit --omit=dev`: las cuenta como 1 alta y 1 moderada, desglosadas en cuatro avisos —uno de XSS al serializar CSS y tres de lectura de archivos `.map` vía `sourceMappingURL` en comentarios—. En la práctica no afectan: todos dependen de procesar CSS controlado por un atacante, y acá el único CSS que se procesa es el nuestro, en tiempo de compilación. Corregirlas exige subir a `next@16.3.4`, que es cambio mayor. |
| **El límite por IP es en memoria** | En Vercel cada instancia serverless tiene la suya, así que el límite es por instancia y se reinicia en cada despliegue. Alcanza para el volumen de una escuela. Si llega spam en serio, se reemplaza por Upstash sin tocar a quien lo llama. Documentado en `lib/rate-limit.js`. |
| **`script-src` lleva `'unsafe-inline'`** | Es la parte floja del CSP. Firmarlo con un nonce obliga a renderizar las páginas en cada visita en lugar de servirlas desde el CDN, y para 18 páginas fijas sin contenido de usuarios cuesta más de lo que cubre. Decisión tomada, no olvido. Explicación completa en `next.config.mjs` y en `seguridad.local.md`. |

---


## 6. El traspaso: que todo quede a nombre de la escuela

**Decidido el 27/12/2026.** El código, el repositorio y el hosting pasan
a cuentas de la escuela. El desarrollador queda como quien administra,
invitado a las dos cuentas, no como dueño.

Esto ordena la relación y resuelve de paso dos cosas: el plan gratuito
de Vercel es solo para uso no comercial —y un sitio que capta alumnos
no lo es—, y hoy el proyecto vive en una cuenta personal, así que
cualquier aviso llega a quien no es el dueño.

### Antes de entregar nada

~~**Sacar de `BITACORA.md` el apartado «Post-entrega del sitio».**~~
**Hecho el 30/12/2026.** Tenía la tarifa por hora, lo que se cobró el
sitio y los precios a proponer, y si el repositorio pasaba tal cual
quedaba a la vista del cliente. Está en `comercial.local.md`, que git
ignora por el patrón `*.local.md`. Verificado después: en los archivos
versionados no queda ninguna cifra de dinero, solo medidas en píxeles.

Repasar también que no quede ninguna credencial en el historial: las
claves viven en variables de entorno y nunca se commitearon, pero
conviene mirarlo una vez antes de ceder el repositorio.

### El orden, que importa

1. **La escuela crea sus cuentas**: GitHub y Vercel. Conviene que el
   usuario y la contraseña queden en manos de Omar, aunque no las use.

   **Este es el paso que destraba todo lo demás, y es lo que hay pedido
   al 29/12/2026.** Conviene que creen primero la de GitHub y después
   entren a Vercel con el botón de «Continuar con GitHub»: así es una
   sola contraseña y quedan vinculadas, que es como el proyecto se
   importa.

   Las dos tienen que ir a un correo que la escuela controle y vaya a
   seguir usando. No al del desarrollador anterior. Cuál es ese correo
   es la pregunta 4 del paso 1b, todavía abierta.
2. **Transferir el repositorio** desde la configuración de GitHub. Se
   conserva el historial completo.
3. **Importar el proyecto en el Vercel de ellos** y cargar las seis
   variables de entorno. Están en `.env.example`.
4. **Comprobar que el sitio compila y anda** en el proyecto nuevo,
   todavía con la dirección de Vercel.
5. **Recién ahí, apuntar el dominio** al proyecto nuevo. Si se hace
   antes, hay un rato sin sitio.
6. **Que inviten al desarrollador** como colaborador en el repositorio
   y como miembro en Vercel, para poder seguir manteniéndolo.
7. **Dar de baja el proyecto viejo**, una vez confirmado que todo anda.


### Dejar el repositorio listo para auditoría

Antes de ceder el repositorio, una pasada de limpieza. **Lo más grueso
ya está hecho**: las 56 sondas y la maqueta de 12,8 MB que viven en
`public/` están fuera del repositorio por el patrón `public/_*.html`
del `.gitignore`, y no llegan a producción.

Lo que queda por revisar:

- **El apartado «Post-entrega del sitio» de `BITACORA.md`**, que tiene
  la tarifa por hora, lo cobrado y los precios a proponer. Va a un
  `*.local.md`.
- **Imágenes versionadas que ya no usa nadie.** Hoy `public/` pesa 40 MB
  en el repositorio. Conviene cruzar lo que hay contra lo que referencia
  `content/imagenes.js` y sacar lo que sobró de pruebas.
- **Código muerto**: componentes, utilidades y estilos sin uso. Hay una
  sonda que lo busca; en el último control estaba limpio salvo falsos
  positivos conocidos, pero se repasa al final.
- **Que no haya credenciales en el historial.** Nunca se commiteó
  ninguna —viven en variables de entorno— pero se mira una vez antes de
  ceder el repositorio, porque después no se puede deshacer.
- **Los dos documentos de trabajo.** `BITACORA.md` y `PENDIENTES.md`
  son útiles para quien herede el proyecto, pero están escritos para
  adentro. Decidir si se entregan como están, se podan, o se reemplazan
  por un README de arquitectura.
- **Las dependencias**: `npm audit` y `npm outdated`, para que el
  proyecto se ceda al día.


### Las cuentas de servicios

Las que se creen de acá en más —Resend para los formularios, y
Supabase y la analítica si contratan la puesta a punto— van **a nombre
de la escuela desde el principio**. Es más fácil crearlas bien que
transferirlas después.


## Anexo — Las consultas abiertas, para mandar por WhatsApp

**Enviado el 20/12/2026.** Queda acá por si hay que repreguntar.

No hay contacto directo con la diseñadora:
se le manda al cliente y el cliente se lo pasa a ella. Por eso va corto,
sin tablas y con negritas de WhatsApp (un asterisco). Y **en primera
persona del singular**, porque lo manda el usuario: nada de "comparamos"
ni "necesitamos". Copiar y pegar:

> Hola! Les paso unas consultas para Zaira, de la web. Son cortas:
>
> *1) La tipografía.* En el diseño, el texto de las páginas pide una
> fuente que se llama "Lexend", pero el archivo nunca la carga: solo
> carga "Archivo". Por eso diez páginas terminan viéndose con Arial y la
> home con Archivo. ¿Cuál va, Lexend o Archivo? Si es Lexend, que me
> pase los pesos y la cargo.
>
> Y atado a eso: ¿el texto va en peso 300 (más fino) o 400 (más
> sólido)? Hoy se está viendo en 400 por el tema de arriba.
>
> *2) La barra de arriba de la home es distinta a la de las otras diez
> páginas*: el fondo, el blanco de los textos y el subrayado. ¿Es a
> propósito o la igualo?
>
> *3) Un color en Staff.* El texto sobre celeste ahí es #262B30, y en
> todo el resto del sitio es #002337. ¿Lo dejo así o lo unifico?
>
> *4) Del logo me faltan tres cosas:*
>
> - Los archivos vectoriales (.svg o .ai) de las tres versiones
> - La camarita plana, de frente, sin sombra ni brillo. La que tengo es
>   la 3D y se ve mal en el iconito chiquito de la pestaña
> - Confirmar el celeste: la paleta dice #47AEE9 pero los archivos
>   tienen #00B0EC, #2CBDEF y #2EABE2
>
> Gracias!

La versión larga y técnica de la consulta sobre tipografía, por si hace
falta explicarla mejor, está en la sección 0, punto 2.
