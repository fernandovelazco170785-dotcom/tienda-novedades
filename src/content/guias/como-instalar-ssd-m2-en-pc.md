---
titulo: Cómo instalar un SSD M.2 en tu PC paso a paso y hacer que Windows lo reconozca
descripcion: "Instala un SSD M.2 NVMe en tu computadora paso a paso: qué revisar antes, el soporte, el disipador y cómo inicializarlo en Windows sin errores."
busqueda: cómo instalar un SSD M.2 en mi PC
categoria: componentes
productos:
  - id: ssd-samsung-990-pro-2tb
    motivo: SSD NVMe M.2 2280 PCIe 4.0 de hasta 7.450 MB/s con caché DRAM, que sostiene la velocidad en copias largas. Buena unidad principal para Windows, juegos y edición.
  - id: ssd-wd-black-sn850x-2tb
    motivo: M.2 2280 PCIe 4.0 de hasta 7.300 MB/s con Modo Juego en su software. Sirve como segundo SSD para tu biblioteca de juegos; si tu placa no trae disipador, hay versión que lo incluye.
  - id: placa-madre-msi-mag-b850-tomahawk-max-wifi
    motivo: "Para armar con Ryzen en AM5: cuatro ranuras M.2 para sumar SSD sin cambiar nada, además de Wi-Fi 7 y PCIe 5.0."
  - id: placa-madre-asus-tuf-gaming-b860-plus-wifi
    motivo: Base para Intel Core Ultra 200 con tres ranuras M.2, Wi-Fi 7 y PCIe 5.0, útil si quieres separar el sistema y los juegos en SSD distintos.
faq:
  - pregunta: ¿Puedo instalar un SSD M.2 PCIe 4.0 en una placa madre PCIe 3.0?
    respuesta: Sí, funciona, porque las generaciones son compatibles entre sí. La diferencia es que la velocidad queda limitada a lo que permite la ranura PCIe 3.0, así que no vas a ver los más de 7.000 MB/s que anuncia la caja. Aun así, la mejora frente a un disco duro es enorme.
  - pregunta: ¿Por qué mi SSD M.2 nuevo no aparece en Windows?
    respuesta: Lo más común es que no esté inicializado. Haz clic derecho en Inicio, abre Administración de discos, inicialízalo como GPT y crea un nuevo volumen simple. Si tampoco aparece ahí, revisa en la BIOS si la placa lo detecta y confirma que esté bien encajado.
  - pregunta: ¿Necesito un disipador para mi SSD M.2?
    respuesta: En un SSD PCIe 4.0 es recomendable, sobre todo si copias archivos grandes o juegas mucho, porque al calentarse puede bajar su velocidad. Si tu placa trae disipador para la ranura, úsalo y quita el plástico de la almohadilla térmica. Si no trae, busca una versión del SSD con disipador.
  - pregunta: ¿Tengo que reinstalar Windows al poner un SSD M.2?
    respuesta: No necesariamente. Si lo usarás como disco extra, basta con inicializarlo y formatearlo. Si quieres que sea el disco del sistema, puedes clonar tu disco actual con un programa de migración o hacer una instalación limpia, y luego ponerlo como primera opción de arranque en la BIOS.
  - pregunta: ¿Cómo sé si mi computadora tiene ranura M.2?
    respuesta: "Busca el modelo de tu placa madre en el manual o en la página del fabricante: ahí aparecen las ranuras M.2, su largo y si son NVMe o SATA. Para ver el modelo, escribe msinfo32 en el buscador de Windows y revisa el campo del fabricante y producto de la placa base."
publicada: "2026-12-21"
---

Comprar un SSD M.2 es una de las mejoras que más se notan en una computadora: Windows arranca antes, los juegos cargan más rápido y los programas abren casi al instante. Lo bueno es que instalarlo es sencillo y no necesitas más que un destornillador. Lo que sí necesitas es revisar un par de cosas antes, porque la mayoría de los problemas no vienen del montaje, sino de comprar una unidad que no encaja con tu placa madre.

En esta guía vas a ver qué revisar antes de comprar, cómo instalar el SSD paso a paso y qué hacer para que Windows lo reconozca.

## Antes de empezar: qué necesitas

- **Una ranura M.2 libre** en tu placa madre. Suele estar entre el procesador y la tarjeta de video, debajo de la tarjeta o cerca del chipset, a veces tapada por un disipador metálico.
- **Un destornillador de cruz pequeño.** Algunas placas usan un seguro de plástico que no necesita tornillo.
- **El manual de tu placa madre**, impreso o en PDF. Ahí dice qué ranura es la principal, qué generación PCIe tiene cada una y si alguna comparte líneas con los puertos SATA.
- **Unos minutos sin apuro** y una superficie limpia y bien iluminada.

## Cómo instalar un SSD M.2 paso a paso

1. **Apaga y desconecta.** Apaga la computadora, quita el cable de corriente y presiona el botón de encendido unos segundos para descargar la energía que quede. Toca una parte metálica del gabinete antes de manipular piezas para soltar la electricidad estática.
2. **Abre el gabinete y ubica la ranura.** Si la ranura está debajo de la tarjeta de video y no llegas, retira la tarjeta: desconecta sus cables de corriente, libera el seguro de la ranura PCIe y sácala con cuidado.
3. **Retira el disipador o el tornillo.** Si la ranura tiene disipador, desatorníllalo y quita el plástico protector de su almohadilla térmica. Si no tiene, retira el tornillo o el seguro del extremo.
4. **Revisa la posición del soporte.** El soporte donde va el tornillo debe coincidir con el largo del SSD. Para un SSD 2280 tiene que estar en la marca de 80 mm; si está en otra, muévelo.
5. **Inserta el SSD en ángulo.** Alinea la muesca del conector con la de la ranura y empújalo inclinado, sin forzar. Quedará levantado en el extremo opuesto: es normal.
6. **Fíjalo.** Baja el SSD con suavidad y asegúralo con el tornillo o el seguro. No aprietes de más: basta con que quede firme.
7. **Vuelve a poner el disipador** si lo había, y la tarjeta de video si la sacaste. Cierra, conecta y enciende.

### Hacer que Windows lo reconozca

Un SSD nuevo llega sin formato, así que no aparece en el Explorador de archivos aunque esté bien instalado. Haz clic derecho en el botón Inicio y entra en **Administración de discos**. Windows te pedirá inicializar el disco: elige **GPT**. Luego haz clic derecho en el espacio "No asignado", elige **Nuevo volumen simple**, asígnale una letra y formatéalo en NTFS. Listo, ya aparece como una unidad más.

Si no lo ves ni en Administración de discos, entra en la BIOS (normalmente con Supr o F2 al encender) y revisa si la placa lo detecta. Si tampoco aparece ahí, apaga y verifica que el SSD esté bien encajado hasta el fondo.

### Si quieres que sea el disco del sistema

Tienes dos caminos: instalar Windows desde cero en el SSD nuevo o clonar tu disco actual con un programa de migración. Muchos fabricantes ofrecen su propia herramienta gratuita para pasar el sistema a sus unidades. Después de clonar o instalar, entra en la BIOS y pon el SSD como primera opción de arranque.

## Criterios de compra

### Formato: el largo del SSD

El número tras "M.2" indica las medidas: 2280 significa 22 mm de ancho y 80 mm de largo. Es el formato más común en computadoras de escritorio y en muchas laptops, pero algunos equipos usan unidades más cortas, como 2230 o 2242. Revisa qué largo acepta tu ranura antes de comprar.

### NVMe o SATA

Que un SSD sea M.2 no significa que sea NVMe. Hay unidades M.2 SATA, que van mucho más lento, y ranuras que solo aceptan una de las dos. El manual de tu placa lo aclara. Si dudas, la guía de [SSD M.2 NVMe o SATA](/guias/ssd-m2-nvme-o-sata-cual-comprar/) te explica cómo distinguirlos.

### Generación PCIe de la ranura

Un SSD PCIe 4.0 funciona en una ranura PCIe 3.0, pero queda limitado a la velocidad de esa generación. Para aprovechar una unidad de más de 7.000 MB/s necesitas una ranura PCIe 4.0 o superior. Si te preguntas si vale la pena saltar a PCIe 5.0, revisa la guía de [SSD PCIe 4.0 o 5.0](/guias/ssd-pcie-4-0-o-5-0-cual-comprar/).

### Ranuras que comparten líneas

En muchas placas, usar cierta ranura M.2 desactiva uno o dos puertos SATA, o reduce la velocidad de una ranura PCIe. Si tienes discos SATA conectados, revisa en el manual qué ranura M.2 usar para no perder ninguno.

### Disipador

Los SSD PCIe 4.0 se calientan en copias largas, y si se calientan demasiado bajan su velocidad para protegerse. Si tu placa trae disipador para la ranura, úsalo. Si no trae, considera un SSD con disipador incluido, y revisa que no choque con la tarjeta de video.

### Capacidad y caché DRAM

Para el sistema y unos pocos juegos, 1 TB se llena rápido: los juegos actuales ocupan mucho. Con 2 TB tienes margen para varios años. Las unidades con caché DRAM mantienen mejor la velocidad en copias largas y en uso intenso que las que no la tienen.

## Errores comunes

- **No revisar el largo del soporte.** Si el tornillo está en la marca de 60 mm, un SSD 2280 queda sin fijar y se puede doblar.
- **Olvidar el plástico de la almohadilla térmica.** El disipador queda puesto, pero no enfría.
- **Forzar el SSD en la ranura.** Entra en ángulo y con poca presión; si no entra, revisa la muesca.
- **Apretar demasiado el tornillo.** Puede doblar la placa del SSD o barrer la rosca del soporte.
- **Pensar que el SSD está dañado porque no aparece en el Explorador.** Casi siempre solo falta inicializarlo en Administración de discos.
- **Comprar un M.2 SATA para una ranura solo NVMe**, o al revés.
- **Usar una ranura que desactiva tus puertos SATA** y "perder" un disco que ya tenías.
- **Clonar el sistema y no cambiar el orden de arranque**, así la computadora sigue iniciando desde el disco viejo.

## Qué SSD y qué placa elegir

### Para el sistema, juegos y edición: Samsung 990 PRO 2 TB

El [Samsung 990 PRO de 2 TB](/producto/ssd-samsung-990-pro-2tb/) es un SSD NVMe M.2 2280 PCIe 4.0 que llega hasta 7.450 MB/s de lectura. Su caché DRAM le ayuda a sostener la velocidad en copias largas, algo que se agradece si editas video o mueves carpetas grandes. Es una buena unidad principal para Windows y tus programas. Para que rinda al máximo, instálalo en una ranura PCIe 4.0 o superior.

### Para ampliar el espacio de juegos: WD_BLACK SN850X 2 TB

El [WD_BLACK SN850X de 2 TB](/producto/ssd-wd-black-sn850x-2tb/) también es M.2 2280 PCIe 4.0, con hasta 7.300 MB/s de lectura, y su software incluye un Modo Juego. Es una buena opción si quieres un segundo SSD solo para tu biblioteca de juegos. Si tu placa no trae disipador M.2, considera la versión que lo incluye.

### Si vas a armar una PC nueva

Si todavía no tienes placa madre, elige una con varias ranuras M.2 para crecer sin cambiar nada. La [MSI MAG B850 Tomahawk MAX WiFi](/producto/placa-madre-msi-mag-b850-tomahawk-max-wifi/) es para Ryzen en AM5 y trae cuatro ranuras M.2, además de Wi-Fi 7 y PCIe 5.0. La [ASUS TUF Gaming B860-PLUS WiFi](/producto/placa-madre-asus-tuf-gaming-b860-plus-wifi/) es para Intel Core Ultra 200 y trae tres ranuras M.2, Wi-Fi 7 y PCIe 5.0. En las dos, revisa el manual para saber qué ranura usar primero.

## Para cerrar

Instalar un SSD M.2 toma unos minutos si antes revisaste el formato, el tipo de ranura y su generación PCIe. Después, solo falta inicializarlo en Windows o clonar tu sistema. Si estás armando una computadora completa, sigue con la guía de [cómo armar una PC paso a paso](/guias/como-armar-una-pc-paso-a-paso/) o revisa toda la [selección de componentes](/categoria/componentes/).
