---
titulo: Cómo formatear un disco externo para usarlo en Mac y Windows
descripcion: Qué formato elegir (exFAT, NTFS, APFS o FAT32) y cómo formatear tu disco externo paso a paso para que funcione en Mac y en Windows.
busqueda: cómo formatear un disco externo para Mac y Windows
categoria: almacenamiento
productos:
  - id: ssd-portatil-seagate-ultra-compact
    motivo: "Tamaño de bolsillo, IP54 y USB 3.2 Gen 2: ideal para llevar archivos a diario entre la computadora de la casa y la del trabajo, formateado en exFAT para Mac y Windows."
  - id: ssd-portatil-sandisk-extreme-pro-usb4
    motivo: "Hasta 3.800 MB/s de lectura según SanDisk, IP65 y caídas de 2 metros: para mover video y proyectos pesados entre Mac y PC con puertos USB4 o Thunderbolt 4."
  - id: usb-pny-turbo-attache-3-128gb-pack-5
    motivo: "Si solo pasas documentos entre equipos, cinco memorias USB 3.0 formateadas en exFAT resuelven sin un SSD. Son USB-A: en una Mac solo con USB-C necesitas adaptador."
faq:
  - pregunta: ¿Qué formato debe tener un disco externo para usarlo en Mac y Windows?
    respuesta: exFAT. Es el formato que Windows y macOS leen y escriben de forma nativa, sin instalar programas, y no tiene el límite de 4 GB por archivo que tiene FAT32.
  - pregunta: ¿Por qué mi Mac no me deja copiar archivos al disco externo?
    respuesta: Lo más probable es que el disco esté en NTFS, el formato de Windows. macOS lo lee pero no escribe en él sin software adicional. Respalda los archivos en otro lugar y formatea el disco en exFAT.
  - pregunta: ¿Formatear en exFAT borra mis archivos?
    respuesta: Sí. Cualquier formateo borra todo el contenido de la unidad. Antes de hacerlo, copia lo que te importe a la computadora o a otro disco, y después vuelve a pasarlo a la unidad ya formateada.
  - pregunta: ¿Puedo usar un disco exFAT para Time Machine?
    respuesta: "No es lo recomendable: Time Machine trabaja con formatos de Apple como APFS. Si quieres usar el mismo disco para Time Machine y para pasar archivos a Windows, divídelo en dos particiones: una APFS y otra exFAT."
  - pregunta: ¿Por qué Windows no me deja elegir FAT32 al formatear mi memoria?
    respuesta: "La ventana de formato de Windows no ofrece FAT32 para unidades de más de 32 GB. Para usar el disco en Mac y Windows no lo necesitas: elige exFAT, que además acepta archivos de más de 4 GB."
publicada: "2026-12-08"
---

Compraste un disco externo, lo conectas a la Mac y no te deja copiar nada. O lo preparaste en la Mac y la computadora con Windows de la oficina te pide formatearlo. Es uno de los problemas más comunes con discos y memorias, y casi siempre tiene la misma causa: el **sistema de archivos** con el que está formateada la unidad.

La buena noticia es que tiene solución en pocos minutos y sin programas extra. En esta guía te explico qué formato elegir para que tu disco funcione en Mac y en Windows, cómo formatearlo desde cada sistema y qué unidad conviene si vas a moverla seguido entre computadoras.

## Qué es el sistema de archivos y por qué importa

El sistema de archivos es la forma en que la unidad organiza lo que guardas. Windows y macOS tienen sus formatos propios, y no siempre se entienden entre sí:

- **NTFS:** el formato de Windows. En Windows funciona perfecto, pero macOS, sin programas adicionales, solo puede leerlo: ves los archivos, pero no puedes copiar ni borrar nada. Por eso muchas personas creen que su disco "está bloqueado" en la Mac.
- **APFS y Mac OS Plus (HFS+):** los formatos de Apple. Windows no los reconoce de forma nativa, así que el disco ni siquiera aparece con sus archivos y el sistema te ofrece formatearlo.
- **FAT32:** el formato antiguo que entiende casi cualquier equipo, desde una Mac hasta un televisor. Su gran problema es que no acepta archivos de más de 4 GB, y hoy un video, un juego o una imagen de disco superan ese tamaño con facilidad.
- **exFAT:** pensado justamente para unidades externas. Windows y macOS lo leen y escriben de forma nativa, y no tiene el límite de 4 GB por archivo.

**La respuesta corta: si vas a usar el disco en Mac y en Windows, formatéalo en exFAT.** Es el único formato que ambos sistemas manejan con lectura y escritura sin instalar nada.

Antes de empezar, una advertencia que vale para todo lo que sigue: **formatear borra todo el contenido de la unidad**. Si el disco ya tiene archivos, cópialos antes a otro lugar.

## Cómo formatear en exFAT desde Windows

1. Conecta el disco o la memoria y abre el **Explorador de archivos**.
2. Ve a **Este equipo**, haz clic derecho sobre la unidad externa y elige **Formatear**. Fíjate bien en la letra de la unidad para no formatear otra.
3. En **Sistema de archivos**, elige **exFAT**.
4. Deja el **tamaño de la unidad de asignación** en el valor predeterminado.
5. Escribe un nombre en **Etiqueta del volumen** si quieres identificarla.
6. Marca **Formato rápido** y presiona **Iniciar**. Confirma la advertencia y en segundos estará lista.

Si la unidad no aparece en el Explorador porque está formateada en un formato de Mac, abre **Administración de discos** (clic derecho en el botón Inicio). Ahí verás el disco aunque Windows no lo entienda; puedes eliminar el volumen y crear uno nuevo en exFAT.

## Cómo formatear en exFAT desde una Mac

1. Conecta la unidad y abre **Utilidad de Discos** (está en Aplicaciones, dentro de Utilidades).
2. En el menú **Visualización**, elige **Mostrar todos los dispositivos**. Así ves el disco físico y no solo el volumen.
3. Selecciona el disco físico (la línea superior, con el nombre del fabricante) y presiona **Borrar**.
4. En **Formato**, elige **ExFAT**.
5. En **Esquema**, elige **Mapa de particiones GUID**, que es el que usan las computadoras actuales con Windows y Mac.
6. Ponle nombre y presiona **Borrar**.

Formatear el disco completo, y no solo el volumen, evita que queden particiones viejas que después causan errores en Windows.

### Opción avanzada: dos particiones

Si usas Time Machine en la Mac, puedes dividir el disco en dos partes desde Utilidad de Discos con el botón **Particionar**: una en APFS para los respaldos de la Mac y otra en exFAT para pasar archivos a Windows. Windows solo verá la parte exFAT. Es útil si tienes un disco grande, pero complica el manejo del espacio, así que solo vale la pena si realmente necesitas ambas cosas.

## Criterios de compra

Si vas a comprar una unidad para moverla entre Mac y Windows, el formato lo eliges tú, pero hay detalles del hardware que hacen la diferencia en el uso diario.

### Conector USB-C y cable incluido

Las Mac recientes y muchas laptops con Windows tienen sobre todo puertos USB-C. Una unidad con conector USB-C y un cable adecuado te evita andar con adaptadores. Si tu otra computadora solo tiene USB-A, revisa si el disco incluye un cable o adaptador para ese puerto.

### Velocidad según tus puertos

Una unidad muy rápida solo rinde lo que permita el puerto más lento al que la conectes. Los SSD con USB4 llegan a su máxima velocidad solo en puertos USB4 o Thunderbolt; en un USB 3.2 común funcionan, pero más lento. Si quieres entender por qué tu SSD no llega a lo que promete, revisa la guía [SSD externo lento: por qué pasa y cómo solucionarlo](/guias/ssd-externo-lento-solucion/).

### Capacidad pensando en archivos grandes

Si vas a llevar videos, proyectos o máquinas virtuales entre equipos, apunta a 1 TB o más. Es justamente con esos archivos donde exFAT te salva del límite de 4 GB de FAT32.

### Resistencia si va en la mochila

Una unidad que viaja todos los días se golpea, se moja o junta polvo. La clasificación IP indica la protección: el primer número es contra polvo y el segundo contra agua. Un SSD externo, sin partes móviles, aguanta mejor los golpes que un disco duro mecánico.

### Tamaño y forma de llevarlo

Si el disco va de una computadora a otra todos los días, que sea pequeño y fácil de guardar ayuda más de lo que parece. Los discos que olvidas en casa no te sirven de nada.

## Errores comunes

- **Formatear sin respaldar antes.** El formateo borra todo. Copia tus archivos a otro lado primero.
- **Usar FAT32 "porque es compatible".** Lo es, pero no admite archivos de más de 4 GB. Para Mac y Windows, exFAT es mejor opción.
- **Dejar el disco en NTFS y usarlo en la Mac.** Vas a poder ver los archivos, pero no guardar nada nuevo sin instalar software adicional.
- **Formatear en APFS y llevarlo a Windows.** Windows no lo reconoce y te va a pedir formatearlo, con el riesgo de que aceptes y pierdas todo.
- **Formatear solo el volumen en la Mac.** Si no eliges "Mostrar todos los dispositivos", pueden quedar particiones viejas que dan problemas después.
- **Desconectar sin expulsar.** exFAT no tiene registro de cambios (journaling) como NTFS o APFS, así que es más sensible a corromperse si sacas el cable mientras escribe. Expulsa siempre la unidad antes de desconectarla.
- **Usar el mismo disco como único respaldo.** Un disco que viaja todos los días puede perderse o dañarse. Si quieres respaldar en serio, mira la guía [cómo hacer una copia de seguridad de tu PC en un disco externo](/guias/como-hacer-copia-de-seguridad-pc-disco-externo/).

## Unidades del catálogo para usar entre Mac y Windows

Las tres opciones se pueden formatear en exFAT y funcionar en ambos sistemas. La diferencia está en cuánto mueves y cómo lo transportas.

- **[SSD portátil Seagate Ultra Compact](/producto/ssd-portatil-seagate-ultra-compact/):** es la opción para quien pasa archivos entre la computadora de la casa y la del trabajo todos los días. Es tan pequeño que lo llevas en el bolsillo o en el llavero, tiene protección IP54 contra polvo y salpicaduras, y usa USB 3.2 Gen 2 (10 Gbps), una velocidad que rinde de sobra para documentos, fotos y respaldos, y que aprovechan casi todas las computadoras actuales.
- **[SSD portátil SanDisk Extreme PRO USB4](/producto/ssd-portatil-sandisk-extreme-pro-usb4/):** pensado para quien mueve video o proyectos pesados entre una Mac y una PC. SanDisk indica hasta 3.800 MB/s de lectura y 3.700 MB/s de escritura, viene en 2 TB y 4 TB, y tiene protección IP65 contra polvo y agua y resistencia a caídas de hasta 2 metros. Para alcanzar esa velocidad necesitas un puerto USB4 o Thunderbolt 4; en puertos más antiguos baja a USB 3.2 Gen 2x2 o menos, según el equipo.
- **[Memorias PNY Turbo Attaché 3 de 128 GB, pack de 5](/producto/usb-pny-turbo-attache-3-128gb-pack-5/):** si lo que mueves son documentos y archivos medianos, una memoria USB 3.0 formateada en exFAT basta. Con cinco unidades puedes dejar una en cada computadora o repartirlas por proyecto. Son de conector USB-A, así que en una Mac solo con USB-C vas a necesitar un adaptador.

Si tu uso es llevar archivos del día a día, el Seagate es el más práctico. Si editas video y tus computadoras tienen USB4 o Thunderbolt, el SanDisk es el que aprovecha esos puertos. Y si solo pasas documentos, las memorias PNY resuelven sin gastar en un SSD.

Si todavía estás comparando modelos y velocidades, la guía [cómo elegir un SSD externo](/guias/como-elegir-ssd-externo/) te ayuda a decidir, y en la [categoría de almacenamiento](/categoria/almacenamiento/) encuentras todas las opciones.
