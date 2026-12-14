// Datos de cada modelo: textos, colores y hacia dónde se mueve cada pieza al despiezar.
// "o" = desplazamiento al despiezar en coordenadas de Blender [x, y, z] (z = arriba).
// "op" = opacidad (para piezas transparentes).
window.MODELOS = {
  marimba: {
    titulo: "La marimba", area: "Música", art: "la marimba",
    tema: {bg:"#24140d", panel:"#331d13", line:"#4c2e1f", acc:"#c8693a", hi:"#f2c14e", mute:"#d6b9a3", on:"#2a140a"},
    partes: {
      Laminas_naturales:{n:"Láminas naturales",c:"#c8693a",o:[0,0,0.36],t:"Las teclas de madera (palisandro o material sintético) de la fila delantera: Do, Re, Mi, Fa, Sol, La, Si. Al golpearlas con la baqueta vibran y producen el sonido.",d:"Cuanto más larga y ancha es la lámina, más grave suena."},
      Laminas_alteradas:{n:"Láminas alteradas",c:"#8e4424",o:[0,0.16,0.52],t:"La fila de atrás, un poco más alta. Son las notas con sostenido o bemol (Do♯, Re♯, Fa♯…) y se agrupan de 2 en 2 y de 3 en 3, como las teclas negras del piano.",d:"Por eso un pianista se orienta enseguida en la marimba."},
      Resonadores:{n:"Resonadores",c:"#e8b83e",o:[0,0.95,-0.05],t:"Tubos metálicos colgados bajo cada lámina. Amplifican el sonido y lo hacen más largo y redondo. Cada tubo está afinado con su lámina.",d:"Los graves necesitan tubos largos; los agudos, muy cortos."},
      Cordon:{n:"Cordón",c:"#e03a3a",o:[0,0,0.22],t:"Cuerda que atraviesa las láminas por unos agujeros situados en sus puntos nodales (los puntos que casi no vibran). Las mantiene en su sitio sin apagar el sonido.",d:"Si sujetáramos la lámina por el centro, sonaría apagada."},
      Postes:{n:"Postes",c:"#d9dde2",o:[0,0,0.08],t:"Pequeños soportes metálicos entre lámina y lámina. El cordón pasa por ellos, y así las láminas quedan separadas y no se tocan entre sí.",d:"También se llaman pivotes o ganchos."},
      Rieles:{n:"Rieles",c:"#7a5033",o:[0,0,0],t:"Barras alargadas sobre las que descansan las láminas, justo debajo de sus puntos nodales. Suelen llevar fieltro o goma para no frenar la vibración.",d:"Siguen una línea en diagonal porque las láminas se acortan hacia el agudo."},
      Cabeceros:{n:"Marco (cabeceros)",c:"#5a3a22",o:[0,-0.75,0.12],t:"Las piezas de los extremos del teclado. Unen los rieles y forman el marco que da rigidez a todo el instrumento.",d:"Los graves quedan a la izquierda del intérprete, como en el piano."},
      Patas:{n:"Patas",c:"#2b2e36",o:[0,0,-0.3],t:"El soporte vertical que eleva el teclado a la altura de la cintura del intérprete. En muchas marimbas la altura se puede regular.",d:"La marimba se toca de pie."},
      Travesano:{n:"Travesaño",c:"#3c6fd1",o:[0,-0.55,-0.22],t:"Barra horizontal que une las dos patas. Evita que la estructura se tuerza y da estabilidad.",d:"También se llama barra de unión."},
      Ruedas:{n:"Ruedas",c:"#555555",o:[0,0,-0.5],t:"Permiten mover la marimba, que es grande y pesada. Suelen tener freno para que no se desplace al tocar.",d:"Una marimba de concierto puede pesar más de 80 kg."},
      Baquetas:{n:"Baquetas",c:"#f2d43a",o:[0.1,-0.45,0.85],t:"Las mazas con las que se golpean las láminas: un mango (madera, ratán o fibra) y una cabeza forrada de hilo o lana.",d:"Cabezas duras dan un sonido brillante; blandas, un sonido suave. Se puede tocar con 2, 4 o incluso 6 baquetas."}
    }
  },
  trompeta: {
    titulo: "La trompeta", area: "Música", art: "la trompeta",
    tema: {bg:"#2a0f17", panel:"#3a1621", line:"#5a2433", acc:"#f2b92e", hi:"#ffd35c", mute:"#e2bfc4", on:"#2a0f17"},
    partes: {
      Boquilla:{n:"Boquilla",c:"#b9c3cf",o:[-0.14,0,0],t:"Pieza metálica donde el trompetista apoya los labios. Los labios vibran dentro de la copa (como un zumbido) y esa vibración pone en marcha el aire de todo el tubo.",d:"Se puede quitar: cada trompetista suele tener la suya."},
      Tudel:{n:"Tudel",c:"#e58b4a",o:[-0.04,0.1,0.07],t:"El primer tramo de tubo, donde se encaja la boquilla. Lleva el aire desde la boquilla hasta la bomba de afinación general.",d:"Es ligeramente cónico: se va ensanchando poco a poco."},
      Bomba_general:{n:"Bomba de afinación general",c:"#f5d36b",o:[0.14,0.1,0],t:"Tubo en forma de U que se desliza hacia fuera o hacia dentro. Al sacarlo, el tubo total es más largo y la trompeta suena un poco más grave: sirve para afinar con el resto de la orquesta.",d:"Si la trompeta suena alta (aguda), se saca un poco la bomba."},
      Pistones:{n:"Pistones",c:"#d7dce3",o:[0,0,0],t:"Las tres válvulas. Al pulsar un pistón, el aire se desvía por un tubo extra y el recorrido se alarga, así que la nota baja. Combinando los tres se consiguen todas las notas.",d:"Pistón 1: baja un tono · Pistón 2: medio tono · Pistón 3: un tono y medio."},
      Botones:{n:"Botones",c:"#fff6ea",o:[0,0,0.1],t:"Las piezas redondas de nácar donde se apoyan los dedos índice, medio y anular de la mano derecha para pulsar los pistones.",d:"El pistón 1 es el más cercano a la boquilla."},
      Bombas_pistones:{n:"Bombas de los pistones",c:"#c9c04a",o:[0,0,-0.1],t:"Los tubos extra en forma de U, uno por pistón. Son los «desvíos» por los que pasa el aire al pulsar. La del 3.er pistón es la más larga y la del 2.º, la más corta.",d:"La 1.ª y la 3.ª se pueden mover mientras se toca para corregir notas desafinadas."},
      Tubo_pabellon:{n:"Tubo del pabellón",c:"#e6a82a",o:[-0.02,-0.12,0.06],t:"El tramo que sale de los pistones, da la vuelta por detrás y avanza hasta la campana, ensanchándose cada vez más.",d:"Estirada, la trompeta mide unos 1,4 metros de tubo."},
      Campana:{n:"Campana (pabellón)",c:"#f2b92e",o:[0.2,-0.12,0.06],t:"La parte final, que se abre como un embudo. Proyecta el sonido hacia fuera y le da potencia y brillo.",d:"Aquí se colocan las sordinas, que cambian el timbre o bajan el volumen."},
      Llave_agua:{n:"Llave de agua",c:"#d9453b",o:[0.2,0.1,-0.08],t:"Pequeña palanca con un corcho. Al pulsarla y soplar, sale el agua que se acumula dentro del tubo mientras se toca.",d:"No es saliva: es sobre todo vapor del aliento que se condensa."},
      Anillo_gancho:{n:"Anillo y gancho",c:"#b8613a",o:[-0.12,0.08,0.18],t:"El gancho, sobre el tudel, sirve para apoyar el meñique de la mano derecha. El anillo, en la 1.ª bomba, permite moverla con el pulgar izquierdo.",d:"Ayudan a sujetar bien el instrumento y a afinar mientras se toca."},
      Abrazaderas:{n:"Abrazaderas",c:"#4c7bd6",o:[0,0,0.24],t:"Pequeños puentes metálicos que unen unos tubos con otros. Hacen que la trompeta sea rígida y no se doble.",d:"Sin ellas, los tubos finos vibrarían y se deformarían con facilidad."}
    }
  },
  celula: {
    titulo: "La célula animal", area: "Biología", art: "la célula",
    tema: {bg:"#0f2230", panel:"#16303f", line:"#23475b", acc:"#f08ba8", hi:"#ffc2d3", mute:"#b5d3e0", on:"#2a0c16"},
    partes: {
      Membrana:{n:"Membrana plasmática",c:"#f08ba8",o:[-1.7,2.4,0.4],t:"La envoltura fina que rodea la célula y la separa del exterior. Controla qué sustancias entran y salen: es semipermeable.",d:"Está formada por una doble capa de lípidos con proteínas incrustadas."},
      Citoplasma:{n:"Citoplasma",c:"#bfe7f2",op:0.3,o:[1.7,2.4,0.4],t:"El medio interno, gelatinoso y formado sobre todo por agua, donde flotan los orgánulos y ocurren muchas reacciones químicas.",d:"Lo recorre una red de filamentos que le da forma: el citoesqueleto."},
      Nucleo:{n:"Núcleo",c:"#8e6bd6",o:[0,0,0],t:"El centro de control. Guarda el ADN, la información genética que dirige toda la actividad de la célula. Lo rodea la envoltura nuclear, una doble membrana con poros.",d:"Por los poros sale el ARN con las «instrucciones» hacia el citoplasma."},
      Nucleolo:{n:"Nucléolo",c:"#3f2a8c",o:[0.15,-0.8,1.05],t:"Zona densa dentro del núcleo donde se fabrican las piezas de los ribosomas.",d:"No tiene membrana propia."},
      RE_rugoso:{n:"Retículo endoplasmático rugoso",c:"#3fa7d6",o:[-1.05,-0.3,0.45],t:"Red de sacos y canales aplanados unida a la envoltura nuclear y cubierta de ribosomas. Fabrica proteínas y las transporta.",d:"Se llama «rugoso» por los ribosomas pegados a su superficie."},
      RE_liso:{n:"Retículo endoplasmático liso",c:"#5fcb8a",o:[1.15,-0.2,-0.35],t:"Red de tubos sin ribosomas. Fabrica lípidos (grasas) y ayuda a eliminar sustancias tóxicas.",d:"Es muy abundante en las células del hígado."},
      Golgi:{n:"Aparato de Golgi",c:"#f5c542",o:[1.05,-0.6,0.65],t:"Pila de sacos aplanados (cisternas). Recibe proteínas y lípidos, los modifica, los empaqueta en vesículas y los envía a su destino.",d:"Es como la «oficina de correos» de la célula."},
      Mitocondrias:{n:"Mitocondrias",c:"#f2843a",o:[-1.0,-0.6,-0.6],t:"Las «centrales de energía». Realizan la respiración celular: usan oxígeno y glucosa para obtener la energía que necesita la célula.",d:"Tienen su propio ADN."},
      Ribosomas:{n:"Ribosomas",c:"#2e3a59",o:[0,-0.5,-1.3],t:"Orgánulos diminutos que fabrican proteínas siguiendo las instrucciones del ADN. Pueden estar libres en el citoplasma o pegados al retículo.",d:"No tienen membrana y también existen en las bacterias."},
      Lisosomas:{n:"Lisosomas",c:"#d64545",o:[0.55,-0.9,1.25],t:"Vesículas llenas de enzimas digestivas. Descomponen sustancias y orgánulos viejos: son la «planta de reciclaje» de la célula.",d:"Son típicos de las células animales."},
      Centriolos:{n:"Centriolos",c:"#20b2aa",o:[-0.75,-0.9,1.25],t:"Dos cilindros perpendiculares formados por 9 grupos de microtúbulos. Organizan el reparto de los cromosomas cuando la célula se divide.",d:"Forman el centrosoma. Las células vegetales no tienen centriolos."}
    }
  },
  movil: {
    titulo: "El teléfono móvil", area: "Tecnología", art: "el móvil",
    tema: {bg:"#10151f", panel:"#182030", line:"#26324a", acc:"#3b7bff", hi:"#9dbcff", mute:"#b8c4d9", on:"#ffffff"},
    partes: {
      Cristal_frontal:{n:"Cristal frontal",c:"#ddebff",op:0.3,o:[0,0.35,0.8],t:"Vidrio endurecido que protege la pantalla. Es táctil: detecta el dedo por pequeños cambios eléctricos (pantalla capacitiva).",d:"Por eso no funciona con guantes normales: hace falta algo que conduzca la electricidad."},
      Pantalla:{n:"Pantalla",c:"#3b7bff",o:[0,0.22,0.58],t:"Panel OLED: cada píxel tiene luz propia en rojo, verde y azul. Combinándolos se forman todos los colores.",d:"En una pantalla OLED, el negro es un píxel apagado: ahorra batería."},
      Camara_frontal:{n:"Cámara frontal y sensores",c:"#23262d",o:[0,0.8,0.45],t:"La cámara para selfis y videollamadas, junto al sensor de proximidad (apaga la pantalla al acercarla a la oreja) y el de luz (ajusta el brillo).",d:"Algunos móviles proyectan puntos infrarrojos invisibles para reconocer la cara."},
      Placa_base:{n:"Placa base",c:"#1f6e5a",o:[0.95,0.25,0.2],t:"El «cerebro»: un circuito impreso con el procesador, la memoria, el almacenamiento y los chips de radio (wifi, datos móviles, bluetooth).",d:"Las tapas plateadas son blindajes que evitan interferencias."},
      Bateria:{n:"Batería",c:"#30343b",o:[-0.95,0,0.12],t:"Batería de iones de litio que almacena la energía eléctrica. Es la pieza más grande del móvil.",d:"Pierde capacidad con los ciclos de carga. Nunca se debe perforar ni calentar."},
      Altavoz_motor:{n:"Altavoz y motor de vibración",c:"#b07be0",o:[-0.55,-0.75,0.05],t:"El altavoz (gris) convierte señales eléctricas en sonido. El motor de vibración (morado) produce las vibraciones y los «toques» que notas en la mano.",d:"El auricular para las llamadas es otro altavoz más pequeño, arriba."},
      Puerto_carga:{n:"Puerto de carga",c:"#e8973a",o:[0.45,-0.8,0.02],t:"Conector USB-C para cargar y pasar datos. La cinta flexible naranja lleva la señal hasta la placa base.",d:"Casi todas las piezas se conectan entre sí con cintas flexibles como esta."},
      Botones:{n:"Botones",c:"#4f5b68",o:[0,0,0.3],t:"Volumen, botón lateral (encender y bloquear) y un botón de acción. Al pulsarlos, cierran un pequeño interruptor dentro del marco.",d:"Muchos móviles combinan botones para hacer una captura de pantalla."},
      Marco:{n:"Marco (chasis)",c:"#7d8b99",o:[0,0,0],t:"La estructura metálica (aluminio, acero o titanio) que sujeta todas las piezas y da resistencia al teléfono.",d:"En muchos móviles, partes del marco funcionan como antenas."},
      Camaras_traseras:{n:"Cámaras traseras",c:"#86a3c6",o:[-0.35,0.95,-0.35],t:"Tres cámaras (gran angular, ultra gran angular y teleobjetivo) y un flash LED. Cada una tiene su lente y su sensor de imagen.",d:"El móvil combina varias fotos en una al instante: es la fotografía computacional."},
      Carcasa_trasera:{n:"Carcasa trasera",c:"#9db8d9",o:[0,0,-0.6],t:"La tapa que cierra el móvil por detrás. Suele ser de vidrio o de plástico.",d:"El vidrio deja pasar la carga inalámbrica; una tapa de metal la bloquearía."}
    }
  }
};
