import type { ConceptDef } from "../engine/types";

// En las preguntas "mc" la primera opción es la correcta: el motor las baraja.
export const conceptsEs: ConceptDef[] = [
  // 1.1
  { id: "c1.1.1", type: "mc", prompt: "¿Qué es un elemento químico?", options: ["Una sustancia formada por átomos del mismo tipo", "Una mezcla de muchas sustancias", "Un tipo de energía", "Un ser vivo muy pequeño"], explanation: "Todos los átomos de un elemento son del mismo tipo. Por ejemplo, el oro solo tiene átomos de oro." },
  { id: "c1.1.2", type: "mc", prompt: "¿Cuántos elementos químicos se conocen hoy?", options: ["118", "20", "50", "1000"], explanation: "Se conocen 118, pero para empezar basta con aprender los más importantes." },
  { id: "c1.1.3", type: "mc", prompt: "El agua (H₂O) está formada por…", options: ["Hidrógeno y oxígeno", "Helio y oxígeno", "Hidrógeno y nitrógeno", "Carbono y oxígeno"], explanation: "H es hidrógeno y O es oxígeno. El 2 indica que hay dos átomos de hidrógeno." },
  { id: "c1.1.4", type: "tf", prompt: "El oxígeno es el gas que necesitamos para respirar", answer: true, explanation: "Respiramos el oxígeno (O) del aire." },
  { id: "c1.1.5", type: "tf", prompt: "El símbolo del nitrógeno es «Ni»", answer: false, explanation: "El nitrógeno es N. «Ni» es el níquel, otro elemento." },
  { id: "c1.1.6", type: "mc", prompt: "El grafito de tu lápiz y los diamantes están hechos del mismo elemento. ¿Cuál?", options: ["Carbono", "Nitrógeno", "Hidrógeno", "Oxígeno"], explanation: "El grafito y el diamante son carbono puro, ordenado de forma distinta." },
  { id: "c1.1.7", type: "mc", prompt: "El aire que respiramos es, sobre todo…", options: ["Nitrógeno", "Oxígeno", "Hidrógeno", "Carbono"], explanation: "Casi el 78% del aire es nitrógeno y solo un 21% es oxígeno." },
  { id: "c1.1.8", type: "tf", prompt: "Cada elemento tiene un símbolo de una o dos letras", answer: true, explanation: "Por ejemplo, C (carbono) o He (helio)." },

  // 1.2
  { id: "c1.2.1", type: "mc", prompt: "¿Cuál es la forma correcta de escribir el símbolo del helio?", options: ["He", "HE", "he", "hE"], explanation: "La primera letra siempre en mayúscula y la segunda en minúscula." },
  { id: "c1.2.2", type: "mc", prompt: "En un símbolo de dos letras…", options: ["La primera va en mayúscula y la segunda en minúscula", "Las dos van en mayúscula", "Las dos van en minúscula", "La primera en minúscula y la segunda en mayúscula"], explanation: "Así se escriben todos: He, Ne, Li, Mg…" },
  { id: "c1.2.3", type: "tf", prompt: "«MG» es una forma correcta de escribir el magnesio", answer: false, explanation: "Se escribe Mg: la g va en minúscula." },
  { id: "c1.2.4", type: "mc", prompt: "Los globos que flotan en el aire se llenan de…", options: ["Helio", "Oxígeno", "Nitrógeno", "Neón"], explanation: "El helio es más ligero que el aire y no arde." },
  { id: "c1.2.5", type: "mc", prompt: "Los letreros luminosos de luz roja-naranja contienen…", options: ["Neón", "Helio", "Litio", "Magnesio"], explanation: "El neón brilla cuando pasa la electricidad." },
  { id: "c1.2.6", type: "mc", prompt: "Las baterías de los móviles llevan…", options: ["Litio", "Magnesio", "Neón", "Helio"], explanation: "Las baterías de iones de litio son ligeras y recargables." },
  { id: "c1.2.7", type: "tf", prompt: "«Co» y «CO» significan lo mismo", answer: false, explanation: "Co es el cobalto (un elemento). CO es un compuesto de carbono y oxígeno. ¡Una mayúscula lo cambia todo!" },
  { id: "c1.2.8", type: "mc", prompt: "¿Qué símbolo está mal escrito?", options: ["nE", "Li", "Mg", "He"], explanation: "El neón se escribe Ne." },

  // 1.3
  { id: "c1.3.1", type: "mc", prompt: "La medalla del primer puesto es de oro. Su símbolo es…", options: ["Au", "Ag", "Or", "O"], explanation: "Viene del latín «aurum». Ag es la plata y O el oxígeno." },
  { id: "c1.3.2", type: "mc", prompt: "Los cables eléctricos de casa suelen ser de…", options: ["Cobre", "Hierro", "Oro", "Aluminio"], explanation: "El cobre conduce muy bien la electricidad y es barato." },
  { id: "c1.3.3", type: "mc", prompt: "Las latas de refresco y el «papel de plata» de la cocina son de…", options: ["Aluminio", "Plata", "Hierro", "Cobre"], explanation: "Aunque lo llamemos «papel de plata», es aluminio." },
  { id: "c1.3.4", type: "mc", prompt: "Un imán atrae los clips porque están hechos de…", options: ["Hierro", "Cobre", "Aluminio", "Oro"], explanation: "Los clips son de acero, que es casi todo hierro." },
  { id: "c1.3.5", type: "tf", prompt: "El símbolo de la plata es «Pl»", answer: false, explanation: "Es Ag, del latín «argentum»." },
  { id: "c1.3.6", type: "mc", prompt: "¿Cuál de estos NO es un metal?", options: ["Oxígeno", "Hierro", "Cobre", "Aluminio"], explanation: "El oxígeno es un gas y no es un metal." },
  { id: "c1.3.7", type: "tf", prompt: "El oxígeno y el oro tienen el mismo símbolo", answer: false, explanation: "El oxígeno es O y el oro es Au." },
  { id: "c1.3.8", type: "mc", prompt: "El hierro que se deja a la lluvia se cubre de una capa marrón. ¿Qué es?", options: ["Óxido (herrumbre)", "Oro", "Cobre", "Sal"], explanation: "El hierro reacciona con el oxígeno y el agua y se oxida." },

  // 1.4
  { id: "c1.4.1", type: "mc", prompt: "¿Qué símbolo tiene una sola letra?", options: ["C", "Cu", "He", "Ne"], explanation: "C es el carbono." },
  { id: "c1.4.2", type: "tf", prompt: "Todos los metales son de color gris", answer: false, explanation: "El oro es amarillo y el cobre es rojizo." },

  // 2.1
  { id: "c2.1.1", type: "mc", prompt: "¿Qué indica el número atómico (Z)?", options: ["El número de protones del núcleo", "El número de átomos", "La masa del elemento", "El año en que se descubrió"], explanation: "Cada elemento tiene su propio número de protones." },
  { id: "c2.1.2", type: "mc", prompt: "¿Qué elemento tiene Z = 1?", options: ["Hidrógeno", "Helio", "Litio", "Oxígeno"], explanation: "El hidrógeno es el primero de la tabla: tiene 1 protón." },
  { id: "c2.1.3", type: "tf", prompt: "Los elementos de la tabla periódica están ordenados por su número atómico", answer: true, explanation: "Van de menor a mayor Z: H (1), He (2), Li (3)…" },
  { id: "c2.1.4", type: "mc", prompt: "Un átomo de carbono tiene 6 protones. ¿Cuál es su Z?", options: ["6", "12", "3", "8"], explanation: "Z = número de protones." },
  { id: "c2.1.5", type: "mc", prompt: "¿Qué elemento va justo después del carbono?", options: ["Nitrógeno", "Oxígeno", "Boro", "Neón"], explanation: "El C tiene Z = 6 y el N tiene Z = 7." },
  { id: "c2.1.6", type: "mc", prompt: "¿Cuál es el símbolo del flúor?", options: ["F", "Fl", "Fu", "Fr"], explanation: "Solo una letra: F. (Fr es el francio.)" },
  { id: "c2.1.7", type: "tf", prompt: "Dos elementos distintos pueden tener el mismo número atómico", answer: false, explanation: "El Z es como el DNI del elemento: no se repite." },
  { id: "c2.1.8", type: "mc", prompt: "El boro y el berilio empiezan por B. ¿Cuál es el símbolo del berilio?", options: ["Be", "B", "Br", "Bi"], explanation: "El boro es B y el berilio es Be." },

  // 2.2
  { id: "c2.2.1", type: "mc", prompt: "¿Cuál es el símbolo del azufre?", options: ["S", "Si", "Az", "Na"], explanation: "Viene del latín «sulphur». Si es el silicio." },
  { id: "c2.2.2", type: "mc", prompt: "Los chips de los ordenadores se fabrican con…", options: ["Silicio", "Azufre", "Sodio", "Cloro"], explanation: "Por eso a una zona de California se le llama Silicon Valley." },
  { id: "c2.2.3", type: "mc", prompt: "La sal de cocina es cloruro de sodio. ¿Qué elementos tiene?", options: ["Na y Cl", "S y Cl", "So y Cl", "Na y C"], explanation: "Na es el sodio y Cl el cloro." },
  { id: "c2.2.4", type: "mc", prompt: "¿Qué elemento se usa para desinfectar el agua de las piscinas?", options: ["Cloro", "Argón", "Fósforo", "Magnesio"], explanation: "Ese «olor a piscina» es por el cloro." },
  { id: "c2.2.5", type: "tf", prompt: "«Ar» es el símbolo de la plata", answer: false, explanation: "Ar es el argón; la plata es Ag." },
  { id: "c2.2.6", type: "mc", prompt: "La tira rascadora de las cajas de cerillas contiene…", options: ["Fósforo", "Sodio", "Argón", "Aluminio"], explanation: "Al rozar, el fósforo rojo ayuda a encender la cerilla." },
  { id: "c2.2.7", type: "mc", prompt: "¿Cuántos elementos hay en el periodo 3?", options: ["8", "2", "18", "10"], explanation: "Del sodio (Na) al argón (Ar)." },
  { id: "c2.2.8", type: "tf", prompt: "El argón es un gas que se usa dentro de algunas bombillas", answer: true, explanation: "Como casi no reacciona, protege el filamento." },

  // 2.3
  { id: "c2.3.1", type: "mc", prompt: "¿Por qué el símbolo del sodio es Na?", options: ["Viene de su nombre en latín, «natrium»", "Es una abreviatura de «nada»", "Se eligió al azar", "Viene de «sal natural» en inglés"], explanation: "Muchos símbolos vienen del latín." },
  { id: "c2.3.2", type: "mc", prompt: "¿Qué elemento es K?", options: ["Potasio", "Kriptón", "Calcio", "Fósforo"], explanation: "Del latín «kalium». El kriptón es Kr." },
  { id: "c2.3.3", type: "mc", prompt: "¿Qué elemento es P?", options: ["Fósforo", "Potasio", "Plomo", "Plata"], explanation: "P = fósforo. El potasio es K." },
  { id: "c2.3.4", type: "mc", prompt: "¿Cuál es el símbolo del plomo?", options: ["Pb", "Pl", "Po", "P"], explanation: "Del latín «plumbum». De ahí viene la palabra «plomero»." },
  { id: "c2.3.5", type: "mc", prompt: "Hg viene de «hydrargyrum», que significa «plata líquida». ¿Qué elemento es?", options: ["Mercurio", "Plata", "Hierro", "Helio"], explanation: "Es un metal plateado y líquido." },
  { id: "c2.3.6", type: "tf", prompt: "El símbolo del hierro, Fe, viene del latín «ferrum»", answer: true, explanation: "Como en «ferrocarril» o «ferretería»." },
  { id: "c2.3.7", type: "mc", prompt: "¿Qué pareja es correcta?", options: ["Ag – plata", "Ag – oro", "Au – plata", "Pt – plata"], explanation: "Ag de «argentum» (plata) y Au de «aurum» (oro)." },
  { id: "c2.3.8", type: "tf", prompt: "El mercurio es un metal líquido a temperatura ambiente", answer: true, explanation: "Es el único metal así." },
  { id: "c2.3.9", type: "mc", prompt: "Cu viene de «cuprum», porque los romanos sacaban este metal de la isla de…", options: ["Chipre", "Creta", "Sicilia", "Cerdeña"], explanation: "Chipre («Cyprus») tenía grandes minas de cobre." },

  // 2.4
  { id: "c2.4.1", type: "mc", prompt: "La leche y los huesos son ricos en…", options: ["Calcio", "Potasio", "Zinc", "Plomo"], explanation: "El calcio fortalece huesos y dientes." },
  { id: "c2.4.2", type: "mc", prompt: "El plátano es famoso por tener mucho…", options: ["Potasio", "Calcio", "Zinc", "Mercurio"], explanation: "El potasio (K) ayuda a que los músculos funcionen bien." },
  { id: "c2.4.3", type: "mc", prompt: "¿Cuál es el símbolo del calcio?", options: ["Ca", "C", "Cl", "K"], explanation: "C es el carbono, Cl el cloro y K el potasio." },
  { id: "c2.4.4", type: "tf", prompt: "El símbolo del zinc es Zn", answer: true, explanation: "Se puede escribir «zinc» o «cinc»." },
  { id: "c2.4.5", type: "mc", prompt: "Para que el hierro no se oxide, se recubre con una capa de…", options: ["Zinc", "Calcio", "Potasio", "Sodio"], explanation: "Es el hierro galvanizado de vallas y farolas." },
  { id: "c2.4.6", type: "tf", prompt: "El plomo se usaba en tuberías, pero hoy se evita porque es tóxico", answer: true, explanation: "El plomo es perjudicial para la salud." },
  { id: "c2.4.7", type: "mc", prompt: "¿Qué número atómico tiene el calcio?", options: ["20", "19", "12", "2"], explanation: "El calcio cierra los 20 primeros elementos." },
  { id: "c2.4.8", type: "mc", prompt: "¿Cuál es el único metal líquido a temperatura ambiente?", options: ["Mercurio", "Plomo", "Zinc", "Sodio"], explanation: "Antes se usaba en termómetros; hoy se evita por ser tóxico." },

  // 2.5
  { id: "c2.5.1", type: "mc", prompt: "¿Qué elemento tiene Z = 11?", options: ["Sodio", "Magnesio", "Neón", "Silicio"], explanation: "El Na, con Z = 11, abre el periodo 3." },
  { id: "c2.5.2", type: "tf", prompt: "«S» es el símbolo del sodio", answer: false, explanation: "S es el azufre; el sodio es Na." },

  // 3.1
  { id: "c3.1.1", type: "mc", prompt: "En la tabla periódica, las columnas se llaman…", options: ["Grupos", "Periodos", "Filas", "Niveles"], explanation: "Columnas = grupos; filas = periodos." },
  { id: "c3.1.2", type: "mc", prompt: "¿Cuántos grupos tiene la tabla periódica?", options: ["18", "7", "8", "118"], explanation: "Del grupo 1 (izquierda) al 18 (derecha)." },
  { id: "c3.1.3", type: "mc", prompt: "¿Cuántos periodos tiene la tabla periódica?", options: ["7", "18", "8", "10"], explanation: "Son las 7 filas horizontales." },
  { id: "c3.1.4", type: "tf", prompt: "Los elementos de un mismo grupo tienen propiedades parecidas", answer: true, explanation: "Por eso a los grupos también se les llama familias." },
  { id: "c3.1.5", type: "mc", prompt: "¿En qué periodo está el sodio (Na)?", options: ["3", "1", "2", "11"], explanation: "El Na abre la tercera fila. 11 es su Z, no su periodo." },
  { id: "c3.1.6", type: "mc", prompt: "¿En qué grupo está el oxígeno (O)?", options: ["16", "2", "8", "6"], explanation: "Su Z es 8, pero está en la columna 16." },
  { id: "c3.1.7", type: "mc", prompt: "¿Qué elemento está en el grupo 1 y el periodo 4?", options: ["Potasio", "Sodio", "Calcio", "Litio"], explanation: "El K está justo debajo del sodio." },
  { id: "c3.1.8", type: "tf", prompt: "El periodo de un elemento indica cuántas capas de electrones tiene", answer: true, explanation: "El Na está en el periodo 3: tiene 3 capas." },

  // 3.2
  { id: "c3.2.1", type: "mc", prompt: "¿Cómo se llaman los metales del grupo 1?", options: ["Alcalinos", "Alcalinotérreos", "Halógenos", "Gases nobles"], explanation: "Li, Na, K… son metales alcalinos." },
  { id: "c3.2.2", type: "mc", prompt: "¿Cómo se llaman los metales del grupo 2?", options: ["Alcalinotérreos", "Alcalinos", "Halógenos", "Gases nobles"], explanation: "Be, Mg, Ca… son alcalinotérreos." },
  { id: "c3.2.3", type: "tf", prompt: "El hidrógeno es un metal alcalino", answer: false, explanation: "Está en el grupo 1, pero es un gas y no es un metal." },
  { id: "c3.2.4", type: "mc", prompt: "¿Qué pasa si echas un trocito de sodio al agua?", options: ["Reacciona con fuerza, burbujea y puede arder", "No pasa nada", "Se convierte en oro", "El agua se congela"], explanation: "Los alcalinos son muy reactivos. ¡No lo hagas en casa!" },
  { id: "c3.2.5", type: "mc", prompt: "¿Cuál de estos NO es un metal alcalino?", options: ["Calcio", "Litio", "Sodio", "Potasio"], explanation: "El calcio está en el grupo 2: es alcalinotérreo." },
  { id: "c3.2.6", type: "mc", prompt: "¿Cuál de estos es un alcalinotérreo?", options: ["Magnesio", "Sodio", "Aluminio", "Potasio"], explanation: "El magnesio está en el grupo 2." },
  { id: "c3.2.7", type: "tf", prompt: "Los metales alcalinos se guardan en aceite para que no reaccionen con el aire", answer: true, explanation: "Reaccionan con el oxígeno y la humedad del aire." },
  { id: "c3.2.8", type: "mc", prompt: "Las bengalas de luz blanca muy brillante llevan…", options: ["Magnesio", "Helio", "Cloro", "Potasio"], explanation: "El magnesio arde con una luz blanca intensa." },

  // 3.3
  { id: "c3.3.1", type: "mc", prompt: "¿Cómo se llaman los elementos del grupo 17?", options: ["Halógenos", "Gases nobles", "Alcalinos", "Alcalinotérreos"], explanation: "F, Cl, Br e I son halógenos." },
  { id: "c3.3.2", type: "mc", prompt: "¿Cómo se llaman los elementos del grupo 18?", options: ["Gases nobles", "Halógenos", "Alcalinos", "Semimetales"], explanation: "He, Ne, Ar, Kr y Xe son gases nobles." },
  { id: "c3.3.3", type: "tf", prompt: "Los gases nobles casi no reaccionan con otros elementos", answer: true, explanation: "Por eso se llaman «nobles»: no se mezclan con los demás." },
  { id: "c3.3.4", type: "mc", prompt: "¿Cuál es el símbolo del yodo?", options: ["I", "Y", "Yo", "Io"], explanation: "Una sola letra: I." },
  { id: "c3.3.5", type: "mc", prompt: "¿Qué halógeno es líquido a temperatura ambiente?", options: ["Bromo", "Cloro", "Flúor", "Yodo"], explanation: "F y Cl son gases, el Br es líquido y el I es sólido." },
  { id: "c3.3.6", type: "mc", prompt: "¿Cuál es el símbolo del kriptón?", options: ["Kr", "K", "Kp", "Cr"], explanation: "K es el potasio y Cr el cromo." },
  { id: "c3.3.7", type: "tf", prompt: "La sal yodada lleva yodo, que necesita la glándula tiroides", answer: true, explanation: "Por eso se añade yodo a la sal." },
  { id: "c3.3.8", type: "mc", prompt: "¿Cuál de estos NO es un gas noble?", options: ["Cloro", "Neón", "Argón", "Xenón"], explanation: "El cloro es un halógeno (grupo 17)." },
  { id: "c3.3.9", type: "mc", prompt: "«Halógeno» significa «formador de…»", options: ["Sales", "Gases", "Metales", "Agua"], explanation: "Como el cloro, que forma la sal de cocina con el sodio." },

  // 3.4
  { id: "c3.4.1", type: "mc", prompt: "¿Dónde están los metales en la tabla periódica?", options: ["A la izquierda y en el centro", "A la derecha", "Solo en la primera fila", "Solo en la última columna"], explanation: "Los no metales están a la derecha." },
  { id: "c3.4.2", type: "tf", prompt: "La mayoría de los elementos son metales", answer: true, explanation: "Más de tres cuartas partes de la tabla son metales." },
  { id: "c3.4.3", type: "mc", prompt: "¿Cuál de estos es un semimetal?", options: ["Silicio", "Sodio", "Azufre", "Argón"], explanation: "Los semimetales (como B y Si) están entre los metales y los no metales." },
  { id: "c3.4.4", type: "mc", prompt: "¿Qué propiedad tienen casi todos los metales?", options: ["Conducen bien la electricidad", "Son gases", "Son transparentes", "Se rompen como el cristal"], explanation: "Por eso los cables son de metal." },
  { id: "c3.4.5", type: "mc", prompt: "¿Cuál de estos es un gas a temperatura ambiente?", options: ["Nitrógeno", "Carbono", "Azufre", "Hierro"], explanation: "H, N, O, F, Cl y los gases nobles son gases." },
  { id: "c3.4.6", type: "mc", prompt: "¿Qué dos elementos de los que estudias son líquidos a temperatura ambiente?", options: ["Mercurio y bromo", "Agua y aceite", "Hierro y cobre", "Oxígeno y nitrógeno"], explanation: "El agua y el aceite son líquidos, pero no son elementos." },
  { id: "c3.4.7", type: "tf", prompt: "El azufre es un metal", answer: false, explanation: "Es un no metal sólido de color amarillo." },
  { id: "c3.4.8", type: "mc", prompt: "¿Cuál de estos es un no metal?", options: ["Carbono", "Aluminio", "Calcio", "Plomo"], explanation: "Los demás son metales." },

  // 3.5
  { id: "c3.5.1", type: "mc", prompt: "Un elemento está en el grupo 18. Seguro que es…", options: ["Un gas noble", "Un metal", "Un halógeno", "Un semimetal"], explanation: "El grupo 18 es el de los gases nobles." },
  { id: "c3.5.2", type: "tf", prompt: "El potasio y el sodio están en el mismo grupo, por eso se parecen", answer: true, explanation: "Los dos son metales alcalinos del grupo 1." },
];
