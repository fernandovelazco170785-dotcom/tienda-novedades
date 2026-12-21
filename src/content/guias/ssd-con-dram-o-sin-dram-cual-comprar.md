---
titulo: "SSD con DRAM o sin DRAM: cuál comprar y cuándo se nota la diferencia"
descripcion: Qué hace la DRAM en un SSD, qué es HMB, cuándo conviene pagar por un SSD con DRAM y cuándo uno sin DRAM alcanza para jugar o trabajar.
busqueda: SSD con DRAM o sin DRAM cuál comprar
categoria: componentes
productos:
  - id: ssd-samsung-990-pro-2tb
    motivo: SSD NVMe PCIe 4.0 con 2 GB de caché DRAM LPDDR4, hasta 7.450 MB/s, 1.200 TBW y 5 años de garantía. Ideal como disco principal que mantiene la velocidad en copias largas y edición.
  - id: ssd-wd-black-sn850x-2tb
    motivo: NVMe PCIe 4.0 con caché DRAM, hasta 7.300 MB/s y 1.200 TBW. Pensado para gamers que quieren 2 TB para juegos y rendimiento estable; existe versión con disipador.
  - id: placa-madre-msi-mag-b850-tomahawk-max-wifi
    motivo: "Placa AM5 con cuatro ranuras M.2: permite usar un SSD con DRAM como disco principal y sumar más unidades para juegos o archivos con el tiempo."
faq:
  - pregunta: ¿Un SSD sin DRAM es malo?
    respuesta: No. Los NVMe sin DRAM que usan HMB rinden muy bien para navegar, estudiar, trabajar en ofimática y jugar. Donde quedan por detrás es en cargas pesadas y largas, con el disco muy lleno o en usos profesionales, donde un SSD con DRAM mantiene mejor la velocidad.
  - pregunta: ¿Se nota la DRAM del SSD en los juegos?
    respuesta: En tiempos de carga la diferencia suele ser pequeña, porque los juegos leen mucho y escriben poco. Se nota más al instalar o actualizar juegos grandes, al copiar muchos archivos o si el SSD está casi lleno.
  - pregunta: ¿HMB usa mucha memoria RAM de mi computadora?
    respuesta: No. HMB toma solo una porción pequeña de la RAM del sistema para guardar la parte más usada de la tabla de mapeo. En una computadora con 16 GB o más no vas a notar la diferencia en la memoria disponible.
  - pregunta: ¿Cómo sé si mi SSD tiene DRAM?
    respuesta: Busca el modelo exacto en la hoja técnica del fabricante o en bases de datos de SSD que listan el controlador y la memoria. Si aparece una caché DRAM, LPDDR4 o DDR4, la tiene; si dice HMB o DRAM-less, no.
  - pregunta: ¿Un SSD con DRAM dura más?
    respuesta: Suele tener mejor resistencia, porque el controlador organiza mejor las escrituras y reduce el desgaste de la memoria flash. Aun así, lo que manda es la cifra de TBW y la garantía de cada modelo, así que compáralas antes de comprar.
publicada: "2026-12-21"
---

Cuando buscas un SSD NVMe, aparecen modelos con la misma capacidad y velocidades de lectura casi iguales, pero con diferencias grandes de precio. Muchas veces la diferencia está en un chip que no sale en la portada: la memoria DRAM del SSD. Por eso tantas personas se preguntan si vale la pena pagar más por un SSD con DRAM o si uno sin DRAM alcanza.

En esta guía vas a ver qué hace esa memoria, qué es la tecnología HMB que usan los modelos sin DRAM, en qué casos se nota la diferencia y cuándo puedes ahorrar sin problema.

## Qué hace la DRAM dentro de un SSD

Un SSD guarda tus archivos en chips de memoria flash NAND, pero no los escribe siempre en el mismo lugar. Para saber dónde quedó cada dato, el controlador lleva una especie de índice llamado tabla de mapeo (FTL o tabla L2P). Cada vez que lees o escribes algo, el SSD tiene que consultar ese índice.

- **En un SSD con DRAM**, la tabla vive en un chip de memoria rápido soldado en el propio SSD. El controlador la consulta casi al instante.
- **En un SSD sin DRAM**, la tabla queda guardada en la misma memoria flash. En el peor caso, leer un dato exige dos accesos a la NAND: uno para buscar la ubicación y otro para traer el dato. Eso suma tiempo, sobre todo en lecturas y escrituras pequeñas y aleatorias.

Un detalle importante: la DRAM no es donde se guardan tus archivos ni es lo mismo que la caché SLC. La caché SLC es una parte de la NAND que trabaja en modo rápido para absorber escrituras; la DRAM es la libreta de direcciones del controlador. Un SSD puede tener una, la otra o las dos.

### Qué es HMB y por qué los SSD sin DRAM ya no son tan lentos

Los SSD NVMe sin DRAM suelen usar **HMB (Host Memory Buffer)**: le piden prestada una pequeña porción de la memoria RAM de tu computadora a través de PCIe y la usan para guardar la parte más consultada de la tabla de mapeo. No reemplaza del todo a una DRAM propia, pero reduce mucho la diferencia en uso doméstico.

HMB solo existe en NVMe. Un SSD SATA sin DRAM no tiene esa ayuda, y por eso los SATA sin DRAM son los que peor se comportan cuando se llenan o cuando reciben mucho trabajo.

## Con DRAM o sin DRAM: la respuesta corta

- **Sin DRAM (con HMB)** alcanza para una laptop de oficina, una computadora para estudiar o un segundo SSD donde solo guardas juegos. Arranques y cargas se sienten casi igual.
- **Con DRAM** conviene para el disco principal de una PC que usas muchas horas, para editar video o fotos, para mover proyectos grandes, para máquinas virtuales y para quien quiere un rendimiento estable aunque el disco esté casi lleno.

La diferencia no está en la velocidad máxima que se anuncia en la caja, sino en la constancia: en cómo se comporta el SSD con muchas tareas a la vez, con escrituras largas y con el paso de los años.

## Criterios de compra

### El uso que le vas a dar

Para navegar, ofimática y jugar, un buen NVMe sin DRAM rinde de forma muy parecida a uno con DRAM. Donde se abre la brecha es en cargas pesadas y mixtas: copiar cientos de gigas, exportar video mientras lees otros archivos, compilar código o tener varias máquinas virtuales. Si tu computadora es tu herramienta de trabajo, la DRAM es una inversión razonable.

### Si será el disco principal o uno secundario

En el disco donde está Windows hay escrituras pequeñas todo el tiempo: actualizaciones, archivos temporales, el navegador, el antivirus. Ahí la DRAM ayuda a mantener la fluidez. Para un segundo SSD que solo guarda juegos o archivos, que se escribe pocas veces y se lee mucho, un modelo sin DRAM es una forma válida de ahorrar.

### Capacidad y qué tan lleno lo vas a tener

Cuanto más grande es el SSD, más grande es su tabla de mapeo y más se nota tener donde guardarla. Además, cuando un SSD se acerca a llenarse, tiene menos espacio para la caché SLC y para reorganizar datos. Los modelos sin DRAM suelen sufrir más en ese escenario. Si compras 2 TB o más y piensas llenarlo, la DRAM pesa más en la decisión.

### Resistencia (TBW) y garantía

El TBW indica cuántos terabytes puedes escribir durante la garantía. Con DRAM, el controlador puede organizar mejor las escrituras y reducir el desgaste de la NAND, y los modelos de gama alta suelen tener cifras de TBW más altas. Revísalo junto con los años de garantía: es una buena señal de para qué uso está pensado el SSD.

### Cómo saber si un SSD tiene DRAM

Los fabricantes no siempre lo ponen en la ficha. Busca en la hoja técnica términos como "caché DRAM", "LPDDR4" o "DDR4"; si dice "HMB" o "DRAM-less", no la tiene. Otra pista es el precio: si un modelo es mucho más barato que otros de la misma marca y velocidad, es probable que sea sin DRAM. También ayuda buscar el modelo exacto en bases de datos de SSD, que listan controlador y memoria.

### Tu plataforma

Un SSD PCIe 4.0 funciona en una ranura PCIe 3.0 o 5.0, pero rinde al máximo en una PCIe 4.0 o superior. Revisa también que tu placa madre tenga una ranura M.2 2280 libre y si trae disipador para esa ranura. Si quieres comparar generaciones, mira la guía de [SSD PCIe 4.0 o 5.0](/guias/ssd-pcie-4-0-o-5-0-cual-comprar/).

## Errores comunes

- **Mirar solo la velocidad de lectura secuencial.** Un SSD sin DRAM puede anunciar cifras parecidas a uno con DRAM y comportarse distinto en el uso real con muchas tareas.
- **Confundir la DRAM con la caché SLC.** Son cosas diferentes; un SSD puede tener caché SLC y no tener DRAM.
- **Comprar un SATA sin DRAM como disco principal.** No tiene HMB y es la combinación que más sufre con el tiempo.
- **Pagar DRAM para un disco que solo guarda juegos.** Si es un segundo SSD de lectura, puedes ahorrar y poner esa diferencia en capacidad.
- **Llenar el SSD hasta el tope.** Con cualquier SSD, y más sin DRAM, conviene dejar una parte libre para que mantenga su rendimiento.
- **No revisar el TBW ni la garantía.** Dos SSD de la misma capacidad pueden estar pensados para niveles de uso muy distintos.

## Qué SSD con DRAM elegir del catálogo

### Para el disco principal y para trabajar: Samsung 990 PRO de 2 TB

El [Samsung 990 PRO de 2 TB](/producto/ssd-samsung-990-pro-2tb/) usa el controlador Pascal de Samsung con 2 GB de caché DRAM LPDDR4 y memoria NAND TLC. Llega hasta 7.450 MB/s de lectura y 6.900 MB/s de escritura secuencial en PCIe 4.0, con 1.200 TBW de resistencia y 5 años de garantía. Es la opción si buscas un disco principal que mantenga la velocidad en copias largas, en edición de video o con el disco bastante lleno. Instálalo en una ranura M.2 2280 PCIe 4.0 para aprovecharlo.

### Para jugar con mucho espacio: WD_BLACK SN850X de 2 TB

El [WD_BLACK SN850X de 2 TB](/producto/ssd-wd-black-sn850x-2tb/) también tiene caché DRAM DDR4 y NAND TLC. Llega hasta 7.300 MB/s de lectura y 6.600 MB/s de escritura, con 1.200 TBW y 5 años de garantía. Está pensado para gamers: su software trae un Modo Juego para mantener el rendimiento, y sus 2 TB dan espacio para muchos juegos actuales. Si tu placa no trae disipador M.2, considera la versión con disipador.

En la práctica, los dos están en el mismo nivel: elige el que tenga mejor disponibilidad o el que encaje con tu uso principal, trabajo o juegos.

### Si vas a armar una PC con varios SSD

La [MSI MAG B850 Tomahawk MAX WiFi](/producto/placa-madre-msi-mag-b850-tomahawk-max-wifi/) tiene cuatro ranuras M.2, así que puedes combinar un SSD con DRAM como disco principal y sumar más unidades para juegos o archivos con el tiempo. Es una placa AM5 en formato ATX, pensada para procesadores Ryzen de la serie 9000.

## Para cerrar

Un SSD sin DRAM con HMB es una compra razonable para uso ligero o como segundo disco. Para el disco principal de una computadora que usas a diario, para trabajar con archivos pesados o si piensas llenarlo, un SSD con DRAM te da un rendimiento más estable y más resistencia. Cuando ya lo tengas, sigue la guía para [instalar un SSD M.2 en tu PC](/guias/como-instalar-ssd-m2-en-pc/) o revisa toda la [selección de componentes](/categoria/componentes/).
