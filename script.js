/*
 * script.js
 *
 * Este archivo controla la interactividad de la página: genera la lista de invitados,
 * permite arrastrarlos y soltarlos sobre el plano y guarda la posición de cada
 * invitado en el almacenamiento local del navegador para que la organización se
 * mantenga al recargar la página.
 */

// Lista predeterminada de invitados. Modifica esta lista para personalizar los nombres.
const defaultGuests = [
  "ALEGRIA CAMPUZANO",
  "ALEGRIA VELEZ",
  "ALEJANDRA RIVAS",
  "ALEJANDRA NUÑEZ",
  "ALEX KRATOCHVILE",
  "AMELIA GRANDA",
  "ANA GARCIA",
  "ANITA NARVAEZ",
  "ANA BELEN BERMEO",
  "ANA LUCIA BERMEO",
  "ANDREA SEGOVIA",
  "ANDREA MALDONADO",
  "ANDREA MANTILLA",
  "ANDRES IZURIETA",
  "ANTONIA CARRION",
  "ANTONIO VASCONEZ",
  "ARIANA GRILLO",
  "ARMANDO FLORES",
  "BEGOÑA LEIVA",
  "BERTHA BORJA",
  "BLANCA MANCERO",
  "CAMILA PAZMIÑO",
  "CAMILA PROCEL",
  "CAMILA CADENA",
  "CAMILA GUARDERAS",
  "CARIDAD BERMEO",
  "CARLOS MARTIN SARZOSA",
  "CARMEN CORAL",
  "CARMEN VÁSCONEZ",
  "CAROLINA BERMEO",
  "CAROLINA VELASCO",
  "CAYETANO BERMEO",
  "CLAUDIA SEGOVIA",
  "CLAUDIA GARCIA SEGOVIA",
  "CRISTINA FLORES",
  "CRISTINA MANCERO",
  "DANIEL STREUBEL",
  "DANIEL VASQUEZ",
  "DANIEL PINTO",
  "DARIO GARCIA",
  "DAVID GARCIA",
  "DAVID BERGER",
  "DAVID MANCERO",
  "DAVID VITERI",
  "DIEGO BERMEO",
  "DOLORES FLORES",
  "DOMENICA RUEDA",
  "EDUARDO HERODIER",
  "ELENA ABASCAL",
  "ELIZABETH TERAN",
  "EMILIA ALVAREZ",
  "EMILIA FLORES",
  "EMILIO ARRIETA",
  "ENITA BERMEO",
  "ERIKA ROSALES",
  "ESTEBAN BERMEO",
  "ESTEBAN GARCIA",
  "ESTEBAN BERMEO SEVILLA",
  "FABIAN GARNIER",
  "ANA JULIA GUZMÁN",
  "FELIPE GARCIA",
  "FELIPE LARREA",
  "FELIPE GARCIA SEGOVIA",
  "FERNANDO GARZA",
  "FRANCISCO CASILLAS",
  "FRANCISCO VILLACRESES",
  "GABRIEL GARCIA",
  "GABRIELA MURRAY",
  "GABRIELA ULLOA",
  "GABRIELA IZURIETA",
  "GABRIELA MALO",
  "GIL BERMEO",
  "GINA VILLAREAL",
  "GLORIA DORADO",
  "GONZALO COBA",
  "HERNANDO RICO",
  "HUBERT OLBRICH",
  "HUGO ERAZO",
  "ILEANA BRUNA",
  "IÑIGO CARRILLO",
  "ISABEL TABORGA",
  "IVAN BELTRAN",
  "JACOBO CAMPUZANO",
  "JAEL ALVAREZ",
  "JAIME BENITEZ",
  "JAVIER MONTERROSA",
  "JESSICA BOLAÑOS",
  "JIMENA DEL SOLAR",
  "JOAQUIN ARRIETA",
  "JORGE BERMEO",
  "JOSE ESTEFAN",
  "JOSE MALO",
  "JOSE GARCIA",
  "JOSE RAMIREZ",
  "JUAN CARLOS ESPINOSA",
  "JUAN DIEGO BERMEO",
  "JUAN FRANCISCO BERMEO",
  "JUAN JAVIER GARCIA GUZMAN",
  "JUAN JORGE VILLOTA",
  "JUAN JOSÉ JARRÍN",
  "JUAN MARTIN FLORES",
  "JUAN MIGUEL GARCIA",
  "JULIA ARGUIÑANO",
  "KAROLA BOLAÑOS",
  "KATRINA RAWSON-MACKENZIE",
  "KEVIN WRIGHT",
  "LUCAS OUTUMURO",
  "LUCAS BERMEO",
  "LUCIA LANDIVAR",
  "LUIS MIGUEL BERMEO",
  "LUISA CADENA",
  "MANUEL SANMARTIN",
  "MANUEL JARAMILLO",
  "MARGARITA ORMAZA",
  "MARO CHRONOPOULOU",
  "MARIA SORIA",
  "MARIA ALEJANDRA BAZANTE",
  "MARIA AUGUSTA ORMAZA",
  "MARIA CLARA GUZMAN",
  "MARIA DE LOURDES MANCERO",
  "MARIA ELENA HOLGUIN",
  "MARIA EMILIA MOYANO",
  "MARIA ESTHER VASCONEZ",
  "MARIA FERNANDA ORMAZA",
  "MARIA ISABEL SEVILLA",
  "MARIA MERCEDES MONTALVO",
  "MARIA PAULA CARRILLO",
  "MARIA ZULEMA PACHECO",
  "MARIELENA MACIAS",
  "MARINA PUIGVENTOS",
  "MARTA WROBLEWSKA",
  "MARTHA DE GUZMAN",
  "MARTIN LOOR",
  "MARTIN CORDOVEZ",
  "MARTIN SANCHEZ",
  "MARTIN GARCIA GUZMAN",
  "MARTIN GARCIA",
  "MATEO DAVILA",
  "MATIAS DIB",
  "MICHAEL ROGERS",
  "MIGUEL GARCIA",
  "MONICA JARRIN",
  "MONICA PAZ Y MIÑO",
  "MONICA BERMEO",
  "NICOLAS BERMEO",
  "NICOLE MUÑOZ",
  "NICOLE DEL ALCAZAR",
  "NIEVES NAVARRETE",
  "PALOMA PIERINI",
  "PAMELA SALAZAR",
  "PAOLA CHIRIBOGA",
  "PAULA CASTILLO",
  "PAZ BERMEO",
  "PEDRO BARROS",
  "PERLA SANCHEZ",
  "PIERRE ZAGDOUN",
  "RAFAEL BERMEO",
  "RAFAELA BERMEO",
  "REGINA FLORES",
  "RICARDO VIEJO",
  "RICARDO CORAL",
  "ROBERTO PARRA",
  "RODRIGO JIMENEZ",
  "ROSA SEVILLA",
  "RYDER SEAMONS",
  "SARA BERMEO",
  "SEBASTIAN BERMEO",
  "SEBASTIAN CORTEZ",
  "SERGEY KATZ",
  "SILVANA ROMERO",
  "SOFIA SERRANO",
  "STEPHANIE SLOAN",
  "STEPHANIE CAÑAR",
  "TATI ALVAREZ",
  "TATIANA COSTA",
  "TREVOR HILTZ",
  "VERONICA BERMEO",
  "WENDY BUSTAMANTE",
  "XIMENA SANCHEZ",
  "DANIELA BELTRÁN",
  "FANNY ROMÁN",
  "IVÁN DARÍO BOTERO",
  "ASTRID SOLANO",
  "LAURA BOTERO Y NOVIO",
  "CAMILA CRUZ",
  "MARÍA PAULA DURÁN",
  "MAURICIO  BERMEO",
  "DAVID ZAMBRANO",
  "DIANA PONCE",
  "ALEXIS COSTA",
  "HIJA ALEXIS COSTA",
  "ALFONSO DARQUEA",
  "ESPOSA ALFONSO DARQUEA",
  "ANDRES AGUILAR",
  "ESPOSA ANDRÉS AGUILAR",
  "ANTONIO HOLGUIN",
  "PAREJA DE ANTONIO HOLGUIN",
  "FABIÃN MORA ALBAN",
  "PAREJA DE FABIÃN MORA ALBAN",
  "FERNANDO VILLACRESES",
  "PAREJA DE FERNANDO VILLACRESES",
  "FRANCISCO SALGADO E IVON PARDO",
  "PAREJA DE FRANCISCO SALGADO E IVON PARDO",
  "GONZALO LEON",
  "IVANA DACARETT",
  "JONNY SAA",
  "PAREJA DE JONNY SAA",
  "JOSE LUIS VITERI",
  "PAREJA DE JOSE LUIS VITERI",
  "JUAN CARLOS BERMEO",
  "ARIEL MANTILLA",
  "PABLO RIVADENEIRA",
  "PAREJA DE PABLO RIVADENEIRA",
  "RAUL AULESTIA  EDDY AUZ",
  "PAREJA DE RAUL AULESTIA  EDDY AUZ",
  "SEBASTIAN PUENTE",
  "KAROL THOMPSON",
  "SEBASTIAN SUASNAVAS",
  "PAREJA DE SEBASTIAN SUASNAVAS",
  "ISABEL CALISTO",
  "PAREJA DE ISABEL CALISTO",
  "SOLEDAD CALISTO",
  "PAREJA DE SOLEDAD CALISTO",
  "ESTEBAN CANDO",
  "PAREJA DE ESTEBAN CANDO",
  "ESTEBAN BERMEO VALENCIA",
  "CAROLINA REYES",
  "JUAN JOSÉ MUÑOZ",
  "DANIELA CASTILLO",
  "MARIO SALVADOR",
  "ANA REDROBÁN",
  "SAMANTHA AGUILAR"
];

// ---------------------------------------------------------------------------
// Configuración de mesas y asignaciones

// Constantes: número de mesas y número de asientos por mesa
const TABLE_COUNT = 23;
const SEATS_PER_TABLE = 10;

/*
 * Definición de la distribución de mesas por filas. Cada subarray representa
 * una fila en el plano y contiene los índices de las mesas (0‑basado) en
 * el orden en que se mostrará. Esta disposición sigue aproximadamente la
 * distribución del plano original para una visualización más intuitiva,
 * pero mantiene la misma distancia y tamaño para todas las mesas.  Las filas
 * contienen 4, 4, 5, 5 y 5 mesas respectivamente (4+4+5+5+5=23).
 */
//
// Disposición de las mesas en filas.
//
// Cada subarreglo representa una fila en el plano. Los valores son los índices
// de las mesas (0‑basado). El orden de estas filas y los índices de las mesas
// se han elegido para aproximar el plano original: hay dos filas de 4 mesas
// y tres filas de 5 mesas. La primera fila comienza en la parte superior del
// plano cerca de la pared, la segunda justo debajo, y así sucesivamente
// hasta la última fila.  Al renderizar, reservaremos un margen a la izquierda
// para representar el escenario y pista de baile.
// Disposición original de las mesas por filas. Esta estructura no se
// utiliza en la versión con posiciones absolutas, pero se mantiene
// documentada para referencia del orden deseado.
const layoutRows = [
  [4, 3, 2, 1, 0],        // Fila superior: mesas 5, 4, 3, 2 y mesa de novios (1)
  [5, 6, 7, 8],          // Segunda fila: mesas 6, 7, 8, 9
  [12, 11, 10, 9],       // Tercera fila: mesas 13, 12, 11, 10
  [13, 14, 15, 16, 17],  // Cuarta fila: mesas 14, 15, 16, 17, 18
  [22, 21, 20, 19, 18]   // Fila inferior: mesas 23, 22, 21, 20, 19
];

/*
 * Forma de cada mesa. Estas formas derivan directamente de los datos
 * proporcionados en venue_layout_preciso.json. Cada mesa utiliza su
 * forma real: 'oval' para la mesa de los novios, 'round' para mesas
 * circulares y 'rect' para mesas cuadradas/rectangulares. Si se
 * necesitan ajustes posteriores, modifique los valores de este array.
 */
const tableShapes = [
  'oval',  // Mesa 1 (Novios)
  'round', // Mesa 2
  'rect',  // Mesa 3
  'round', // Mesa 4
  'rect',  // Mesa 5
  'rect',  // Mesa 6
  'round', // Mesa 7
  'rect',  // Mesa 8
  'round', // Mesa 9
  'rect',  // Mesa 10
  'round', // Mesa 11
  'rect',  // Mesa 12
  'round', // Mesa 13
  'rect',  // Mesa 14
  'round', // Mesa 15
  'rect',  // Mesa 16
  'round', // Mesa 17
  'rect',  // Mesa 18
  'rect',  // Mesa 19
  'round', // Mesa 20
  'rect',  // Mesa 21
  'round', // Mesa 22
  'rect'   // Mesa 23
];

/*
 * Número de puestos por mesa. La mesa de los novios (índice 0) tiene
 * 18 asientos, y todas las demás mesas tienen 10 asientos. Este
 * array se genera a partir de venue_layout_preciso.json y debe
 * contener 23 valores (uno por cada mesa).
 */
const tableSeatCounts = [
  18,
  10, 10, 10, 10,  // Mesas 2–5
  10, 10, 10, 10,  // Mesas 6–9
  10, 10, 10, 10,  // Mesas 10–13
  10, 10, 10, 10,  // Mesas 14–17
  10, 10, 10, 10,  // Mesas 18–21
  10, 10           // Mesas 22–23
];

/*
 * Posiciones absolutas de cada mesa (en porcentajes). Cada entrada
 * especifica la coordenada izquierda (left) y superior (top) del
 * contenedor de la mesa en el plano. Estas posiciones están basadas
 * en el plano original proporcionado por el usuario. La mesa 1 (índice 0)
 * se coloca en la esquina superior derecha y tiene 18 puestos. El resto
 * de mesas siguen la distribución aproximada de la imagen: dos filas de
 * cuatro mesas y tres filas de cinco mesas. Si no se encuentra una
 * posición para un índice, la mesa no se renderizará.
 */
/*
 * Posiciones de cada mesa expresadas en porcentaje. Estas coordenadas se
 * calculan directamente a partir de venue_layout_preciso.json. Cada
 * entrada especifica la posición del vértice superior izquierdo del
 * contenedor de la mesa en relación al tamaño total del plano (2047×1445 px).
 * No se realiza ningún ajuste manual sobre estas posiciones.
 */
const tablePositions = {
  0: { left: 82.80410356619443, top: 6.228373702422145 },
  1: { left: 74.74352711284807, top: 6.228373702422145 },
  2: { left: 66.92721055202736, top: 6.228373702422145 },
  3: { left: 59.110893991206645, top: 6.228373702422145 },
  4: { left: 51.294577430385935, top: 6.228373702422145 },
  5: { left: 51.294577430385935, top: 22.837370242214533 },
  6: { left: 59.110893991206645, top: 22.837370242214533 },
  7: { left: 66.92721055202736, top: 22.837370242214533 },
  8: { left: 74.74352711284807, top: 22.837370242214533 },
  9: { left: 66.92721055202736, top: 39.44636678200692 },
  10: { left: 59.110893991206645, top: 39.44636678200692 },
  11: { left: 51.294577430385935, top: 39.44636678200692 },
  12: { left: 43.47826086956522, top: 39.44636678200692 },
  13: { left: 43.47826086956522, top: 56.05536332179931 },
  14: { left: 51.294577430385935, top: 56.05536332179931 },
  15: { left: 59.110893991206645, top: 56.05536332179931 },
  16: { left: 66.92721055202736, top: 56.05536332179931 },
  17: { left: 74.74352711284807, top: 56.05536332179931 },
  18: { left: 74.74352711284807, top: 72.66435986159169 },
  19: { left: 66.92721055202736, top: 72.66435986159169 },
  20: { left: 59.110893991206645, top: 72.66435986159169 },
  21: { left: 51.294577430385935, top: 72.66435986159169 },
  22: { left: 43.47826086956522, top: 72.66435986159169 }
};

// -------------------------------------------------------------------------
// Ajuste de posiciones de las mesas para reflejar el plano original y
// evitar superposiciones. Este objeto redefine las coordenadas de cada
// mesa tras la declaración inicial de tablePositions. Las posiciones
// están expresadas en porcentajes relativos al plano y siguen la
// distribución observada en la imagen de referencia: la fila superior
// contiene las mesas 5, 4, 3, 2 y la mesa de novios (mesa 1) en la
// esquina superior derecha; la segunda fila tiene tres mesas (6, 7 y 8);
// las siguientes filas contienen cinco mesas cada una. Si se necesita
// ajustar más las coordenadas, modifique los valores de left y top
// correspondientes a cada índice.
// updatedPositions y Object.assign se eliminan porque las posiciones de
// las mesas se obtienen directamente de venue_layout_preciso.json.

/*
 * Tamaños de cada mesa. Por defecto las mesas ocupan un 10 % de ancho y alto
 * del plano. Se puede especificar un tamaño distinto para una mesa
 * concreta añadiendo una entrada en este objeto. Por ejemplo, la mesa
 * de los novios (índice 0) es algo más grande.
 */
/*
 * Sobrescribe los tamaños por defecto de las mesas. Estas dimensiones
 * se han calculado a partir de los valores de width_px y height_px del
 * JSON original. El índice 0 corresponde a la mesa ovalada de los novios,
 * que es notablemente más ancha, mientras que el resto de mesas comparten
 * un tamaño común (6.8393 % de ancho y 9.6886 % de alto).
 */
const tableSizeOverrides = {
  0: { width: 13.678553981436249, height: 9.688581314878892 },
  1: { width: 6.839276990718124, height: 9.688581314878892 },
  2: { width: 6.839276990718124, height: 9.688581314878892 },
  3: { width: 6.839276990718124, height: 9.688581314878892 },
  4: { width: 6.839276990718124, height: 9.688581314878892 },
  5: { width: 6.839276990718124, height: 9.688581314878892 },
  6: { width: 6.839276990718124, height: 9.688581314878892 },
  7: { width: 6.839276990718124, height: 9.688581314878892 },
  8: { width: 6.839276990718124, height: 9.688581314878892 },
  9: { width: 6.839276990718124, height: 9.688581314878892 },
  10: { width: 6.839276990718124, height: 9.688581314878892 },
  11: { width: 6.839276990718124, height: 9.688581314878892 },
  12: { width: 6.839276990718124, height: 9.688581314878892 },
  13: { width: 6.839276990718124, height: 9.688581314878892 },
  14: { width: 6.839276990718124, height: 9.688581314878892 },
  15: { width: 6.839276990718124, height: 9.688581314878892 },
  16: { width: 6.839276990718124, height: 9.688581314878892 },
  17: { width: 6.839276990718124, height: 9.688581314878892 },
  18: { width: 6.839276990718124, height: 9.688581314878892 },
  19: { width: 6.839276990718124, height: 9.688581314878892 },
  20: { width: 6.839276990718124, height: 9.688581314878892 },
  21: { width: 6.839276990718124, height: 9.688581314878892 },
  22: { width: 6.839276990718124, height: 9.688581314878892 }
};

/*
 * Elementos estáticos del plano (tarima, pista de baile y bar).
 * Las posiciones y tamaños se expresan en porcentaje y fueron
 * calculados a partir de venue_layout_preciso.json. La tarima y la
 * pista de baile ocupan la parte superior izquierda del plano y el
 * bar se sitúa en el tercio inferior izquierdo.
 */
/*
 * Elementos estáticos del plano (tarima, pista de baile y bar). Las
 * coordenadas y dimensiones se obtienen del archivo JSON original y
 * se expresan en porcentaje respecto al tamaño total del plano. No se
 * aplican desplazamientos ni redimensiones adicionales para mantener la
 * fidelidad con el plano de referencia.
 */
const staticElements = {
  stage: {
    left: 0.0,
    top: 0.0,
    width: 17.098192476795308,
    height: 41.522491349480966,
    label: 'Tarima'
  },
  'dance-floor': {
    left: 7.083536883243771,
    top: 0.0,
    width: 31.753786028334147,
    height: 41.522491349480966,
    label: 'Pista'
  },
  bar: {
    left: 0.0,
    top: 45.32871972318339,
    width: 17.098192476795308,
    height: 10.380622837370241,
    label: 'Bar'
  }
};

// Colores pastel para las mesas. Cada mesa obtendrá un color distinto de esta
// lista para dar una apariencia más divertida y fácil de distinguir. Si
// hubiera más mesas que colores disponibles, los colores se reutilizarán.
const tableColors = [
  '#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF',
  '#C4DEF6', '#F6BDF6', '#F6EABF', '#BFF6BF', '#F6BFDA',
  '#D9E2F3', '#E6C1F8', '#FDE6B6', '#D5F5E3', '#F6D2DB',
  '#CDEAF6', '#F3CCE7', '#FFF0B3', '#B3FFF5', '#F4C4C4',
  '#C4F4D9', '#C4D9F4', '#EFD5F2'
];

// Posiciones de las mesas en el plano. En esta nueva versión calculamos
// dinámicamente las posiciones para distribuir las mesas en una cuadrícula
// regular. La cantidad de columnas se puede ajustar modificando
// LAYOUT_COLUMNS. El tamaño y los márgenes se calculan de forma que
// todas las mesas se repartan equitativamente en el espacio disponible.
const LAYOUT_COLUMNS = 5;

// Estructura de asignaciones por mesa: cada clave es el índice de mesa y el
// valor es un array de longitud SEATS_PER_TABLE con los ids de los invitados
// o null si el asiento está libre.
let tableAssignments = {};
// Mapeo de invitados a su mesa y asiento actual, para evitar duplicados al
// mover a un invitado de una mesa a otra.
let guestAssignment = {};

// Inválido: ID del invitado que se está arrastrando actualmente.
// Utilizado para permitir asignar haciendo clic en un asiento o mesa cuando
// el evento de soltar no se activa correctamente. Se actualiza en
// handleGuestDragStart y handleSeatDragStart y se restablece al finalizar
// el arrastre.
let currentDraggedGuestId = null;

// Carga las asignaciones desde localStorage
// Si el script se actualiza (p. ej. se cambia la cantidad de puestos por mesa o la distribución
// de las mesas), asignamos un número de versión para limpiar las asignaciones almacenadas.
const CURRENT_VERSION = '4';
try {
  if (localStorage.getItem('tableAssignmentsVersion') !== CURRENT_VERSION) {
    localStorage.removeItem('tableAssignments');
    localStorage.setItem('tableAssignmentsVersion', CURRENT_VERSION);
  }
} catch (e) {
  // Si el acceso a localStorage falla, simplemente ignoramos la versión
}
try {
  tableAssignments = JSON.parse(localStorage.getItem('tableAssignments')) || {};
  guestAssignment = {};
  // Asegura que todas las mesas existan y tengan el número correcto de asientos
  for (let i = 0; i < TABLE_COUNT; i++) {
    const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
    if (!Array.isArray(tableAssignments[i])) {
      tableAssignments[i] = new Array(seatCount).fill(null);
    } else {
      // Completa con nulls si faltan asientos; recorta si hay de más
      if (tableAssignments[i].length < seatCount) {
        while (tableAssignments[i].length < seatCount) {
          tableAssignments[i].push(null);
        }
      } else if (tableAssignments[i].length > seatCount) {
        tableAssignments[i] = tableAssignments[i].slice(0, seatCount);
      }
    }
    // Construye guestAssignment inverso
    tableAssignments[i].forEach((guestId, seatIndex) => {
      if (guestId !== null && guestId !== undefined) {
        guestAssignment[guestId] = { table: i, seat: seatIndex };
      }
    });
  }
} catch (err) {
  // Inicializa estructuras vacías en caso de error
  tableAssignments = {};
  for (let i = 0; i < TABLE_COUNT; i++) {
    const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
    tableAssignments[i] = new Array(seatCount).fill(null);
  }
  guestAssignment = {};
}

// Elimina las asignaciones antiguas basadas en cuadrícula, si existen
try {
  localStorage.removeItem('seatAssignments');
} catch (e) {
  // ignorar errores
}

// Al cargar el DOM construimos la interfaz
document.addEventListener('DOMContentLoaded', () => {
  const guestsContainer = document.getElementById('guests');
  // El contenedor de mesas ya no existe, ya que las mesas se dibujan sobre el plano
  const assignmentTableBody = document.querySelector('#assignment-table tbody');
  const exportButton = document.getElementById('export-button');
  const exportImageButton = document.getElementById('export-image-button');
  const floorPlan = document.getElementById('floor-plan');
  const floorPlanWrapper = document.getElementById('floor-plan-wrapper');
  const zoomRange = document.getElementById('zoom-range');
  const guestPanel = document.getElementById('guest-panel');

  // Configurar zoom inicial del plano
  if (zoomRange) {
    floorPlan.style.transform = 'scale(' + parseFloat(zoomRange.value) + ')';
    zoomRange.addEventListener('input', (e) => {
      const zoomValue = parseFloat(e.target.value);
      floorPlan.style.transform = 'scale(' + zoomValue + ')';
    });
  }

  // Panning mediante arrastre con el mouse
  let isPanning = false;
  let startX, startY, scrollLeft, scrollTop;
  floorPlanWrapper.addEventListener('mousedown', (e) => {
    // sólo drag izquierdo
    if (e.button !== 0) return;
    isPanning = true;
    floorPlanWrapper.classList.add('panning');
    startX = e.clientX;
    startY = e.clientY;
    scrollLeft = floorPlanWrapper.scrollLeft;
    scrollTop = floorPlanWrapper.scrollTop;
  });
  document.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    floorPlanWrapper.scrollLeft = scrollLeft - dx;
    floorPlanWrapper.scrollTop = scrollTop - dy;
  });
  document.addEventListener('mouseup', () => {
    if (isPanning) {
      isPanning = false;
      floorPlanWrapper.classList.remove('panning');
    }
  });
  floorPlanWrapper.addEventListener('mouseleave', () => {
    if (isPanning) {
      isPanning = false;
      floorPlanWrapper.classList.remove('panning');
    }
  });

  // Permitir que los eventos de arrastre pasen al interior del plano
  // Si no se llama preventDefault en dragover sobre el plano, el drop
  // no se activará en los elementos hijos (mesas o asientos). Esta
  // función garantiza que se pueda soltar un invitado en cualquier
  // punto del plano.
  if (floorPlan) {
    floorPlan.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
  }

  // Construye la lista de invitados disponibles (no asignados)
  const guests = defaultGuests.map((name, index) => ({ id: index.toString(), name }));
  function renderGuests() {
    guestsContainer.innerHTML = '';
    guests.forEach((guest) => {
      if (guestAssignment[guest.id] !== undefined) return; // skip assigned
      const li = document.createElement('li');
      li.textContent = guest.name;
      li.classList.add('guest');
      li.setAttribute('draggable', 'true');
      li.dataset.id = guest.id;
      li.addEventListener('dragstart', handleGuestDragStart);
      li.addEventListener('dragend', handleDragEnd);
      guestsContainer.appendChild(li);
    });
  }

  // Construye las mesas con sus asientos
  function renderTables() {
    // Referencia al plano donde se insertarán las mesas, el escenario y la pista
    const floorPlanEl = document.getElementById('floor-plan');
    if (!floorPlanEl) return;
    // Elimina mesas, escenario y pista previas
    floorPlanEl.querySelectorAll('.table').forEach((el) => el.remove());
    floorPlanEl.querySelectorAll('.stage').forEach((el) => el.remove());
    floorPlanEl.querySelectorAll('.dance-floor').forEach((el) => el.remove());
    floorPlanEl.querySelectorAll('.bar').forEach((el) => el.remove());
    // ------------------------------------------------------------------
    // Añadimos los elementos estáticos (tarima, pista de baile, bar) según
    // las posiciones normalizadas en staticElements. Cada elemento se
    // representa como un div con su propia clase para poder aplicar
    // estilos específicos. La etiqueta se inserta como texto.
    Object.keys(staticElements).forEach((key) => {
      const elDef = staticElements[key];
      const el = document.createElement('div');
      el.classList.add(key);
      el.style.left = elDef.left + '%';
      el.style.top = elDef.top + '%';
      el.style.width = elDef.width + '%';
      el.style.height = elDef.height + '%';
      el.textContent = elDef.label;
      floorPlanEl.appendChild(el);
    });
    // ------------------------------------------------------------------
    // Recorre la lista de mesas y crea cada una según sus posiciones y tamaños
    for (let i = 0; i < TABLE_COUNT; i++) {
      const pos = tablePositions[i];
      if (!pos) continue; // si no hay posición definida, no se renderiza la mesa
      // Crea el contenedor de la mesa
      const tableEl = document.createElement('div');
      tableEl.classList.add('table');
      tableEl.dataset.tableIndex = i.toString();
      // Determina la forma a partir de tableShapes
      tableEl.dataset.shape = tableShapes[i] || 'round';
      // Aplica las coordenadas
      tableEl.style.left = pos.left + '%';
      tableEl.style.top = pos.top + '%';
      // Obtiene el tamaño de la mesa (por defecto 10x10, con overrides)
      const sizeOverride = tableSizeOverrides[i];
      const width = sizeOverride && sizeOverride.width ? sizeOverride.width : 10;
      const height = sizeOverride && sizeOverride.height ? sizeOverride.height : 10;
      tableEl.style.width = width + '%';
      tableEl.style.height = height + '%';
      // Eventos para arrastrar y soltar
      tableEl.addEventListener('dragover', (e) => {
        e.preventDefault();
      });
      tableEl.addEventListener('drop', (e) => {
        e.preventDefault();
        const guestId = e.dataTransfer.getData('guest-id');
        if (!guestId) return;
        assignGuestToTable(guestId, i);
      });
      tableEl.addEventListener('click', (e) => {
        if (e.target.classList && e.target.classList.contains('seat')) return;
        if (currentDraggedGuestId) {
          assignGuestToTable(currentDraggedGuestId, i);
          currentDraggedGuestId = null;
        }
      });
      // Crea el círculo o rectángulo central y el número de mesa
      const circleEl = document.createElement('div');
      circleEl.classList.add('table-circle');
      const color = tableColors[i % tableColors.length];
      circleEl.style.borderColor = color;
      circleEl.style.backgroundColor = hexToRGBA(color, 0.15);
      tableEl.appendChild(circleEl);
      const numberEl = document.createElement('div');
      numberEl.classList.add('table-number');
      numberEl.textContent = (i + 1).toString();
      numberEl.style.color = color;
      tableEl.appendChild(numberEl);
      // Crea los asientos de la mesa
      createSeatsForTable(tableEl, i);
      // Agrega la mesa al plano
      floorPlanEl.appendChild(tableEl);
    }
  }

  /**
   * Crea y posiciona los asientos para una mesa concreta de forma circular.
   * @param {HTMLElement} seatsContainer - contenedor (.seats-grid) donde se insertan los asientos
   * @param {number} tableIndex - índice de la mesa
   */
  function createSeatsForTable(overlayEl, tableIndex) {
    // El contenedor de la mesa se pasa como overlayEl (en la nueva versión
    // overlayEl es el propio elemento .table). Se limpia cualquier asiento
    // existente para volver a generarlos.
    overlayEl.querySelectorAll('.seat').forEach((el) => el.remove());
    const seatCount = tableSeatCounts[tableIndex] || SEATS_PER_TABLE;
    // Determina la forma de la mesa (round o rect)
    const shape = tableShapes[tableIndex] || 'round';
    // Selecciona el color de la mesa para aplicar a sus asientos
    const color = tableColors[tableIndex % tableColors.length];
    // Función auxiliar para crear un asiento y configurar sus eventos y estilo
    const createSeat = (seatIndex, leftPercent, topPercent, seatSize) => {
      const seatEl = document.createElement('div');
      seatEl.classList.add('seat');
      seatEl.dataset.tableIndex = tableIndex.toString();
      seatEl.dataset.seatIndex = seatIndex.toString();
      seatEl.style.width = seatSize + '%';
      seatEl.style.height = seatSize + '%';
      seatEl.style.left = leftPercent + '%';
      seatEl.style.top = topPercent + '%';
      // Establecer color de borde y fondo con transparencia según ocupación
      seatEl.style.borderColor = color;
      const occupied = tableAssignments[tableIndex][seatIndex] !== null && tableAssignments[tableIndex][seatIndex] !== undefined;
      const occupancyAlpha = occupied ? 0.35 : 0.12;
      seatEl.style.backgroundColor = hexToRGBA(color, occupancyAlpha);
      const guestId = tableAssignments[tableIndex][seatIndex];
      if (guestId !== null && guestId !== undefined) {
        seatEl.classList.add('occupied');
        seatEl.dataset.guestId = guestId;
        // Agrega el nombre abreviado del invitado
        const seatNameEl = document.createElement('span');
        seatNameEl.classList.add('seat-name');
        const fullName = defaultGuests[parseInt(guestId, 10)];
        seatNameEl.textContent = getInitials(fullName);
        seatNameEl.title = fullName;
        seatEl.appendChild(seatNameEl);
        // Permitir arrastrar la silla para mover al invitado
        seatEl.setAttribute('draggable', 'true');
        seatEl.addEventListener('dragstart', handleSeatDragStart);
      }
      // Permitir soltar invitados en asientos específicos
      seatEl.addEventListener('dragover', (e) => {
        e.preventDefault();
      });
      seatEl.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const newGuestId = e.dataTransfer.getData('guest-id');
        if (!newGuestId) return;
        assignGuestToSeat(newGuestId, tableIndex, seatIndex);
      });
      // Permitir asignar mediante clic cuando se arrastra un invitado
      seatEl.addEventListener('click', (e) => {
        e.stopPropagation();
        if (seatEl.classList.contains('occupied')) {
          if (!currentDraggedGuestId) {
            // Elimina al invitado de la mesa y lo devuelve a la lista
            const gid = tableAssignments[tableIndex][seatIndex];
            if (gid !== null && gid !== undefined) {
              removeGuestFromTable(tableIndex, seatIndex, gid);
            }
          } else {
            assignGuestToSeat(currentDraggedGuestId, tableIndex, seatIndex);
            currentDraggedGuestId = null;
          }
        } else {
          if (currentDraggedGuestId) {
            assignGuestToSeat(currentDraggedGuestId, tableIndex, seatIndex);
            currentDraggedGuestId = null;
          }
        }
      });
      overlayEl.appendChild(seatEl);
    };

    // Asignación especial para la mesa de los novios (índice 0). La mesa de los
    // novios tiene 18 puestos y se representa como un óvalo inclinado para
    // imitar el diseño original. Calculamos las coordenadas de cada
    // asiento sobre una elipse rotada. Ajusta radioX, radioY y el ángulo de
    // rotación para cambiar la forma u orientación del óvalo.
    if (tableIndex === 0) {
      // La mesa de los novios es ovalada y está orientada en diagonal
      // apuntando hacia la esquina superior derecha del plano. Para que
      // las sillas queden pegadas al borde del óvalo usamos un radio
      // horizontal que ocupa prácticamente todo el ancho del contenedor
      // (50 % menos la mitad del tamaño de la silla) y un radio vertical
      // proporcional a las dimensiones reales de la mesa (relación altura/ancho
      // ≈ 0.708). La rotación negativa (−45°) alinea el eje mayor del
      // óvalo con la diagonal hacia la esquina superior derecha.
      const seats = seatCount;
      // Tamaño del asiento expresado en porcentaje relativo al contenedor.
      // Se mantiene en 10 % para que las iniciales sean legibles y los
      // asientos queden pegados al borde de la mesa.
      const seatSizePercent = 10;
      // Radio horizontal y vertical de la elipse. Se utilizan valores
      // ligeramente menores de 50 % para que las sillas se sitúen justo
      // fuera del borde de la mesa y no queden demasiado separadas.
      const radiusX = 40;
      const radiusY = 40 * (tableSizeOverrides[0].height / tableSizeOverrides[0].width);
      const rotation = -Math.PI / 4; // -45 grados (diagonal hacia la esquina)
      for (let j = 0; j < seats; j++) {
        const angle = (2 * Math.PI * j) / seats;
        const x = radiusX * Math.cos(angle);
        const y = radiusY * Math.sin(angle);
        // Rotar la elipse para alinear el eje mayor con la diagonal
        const rotatedX = x * Math.cos(rotation) - y * Math.sin(rotation);
        const rotatedY = x * Math.sin(rotation) + y * Math.cos(rotation);
        const leftPercent = 50 + rotatedX - seatSizePercent / 2;
        const topPercent = 50 + rotatedY - seatSizePercent / 2;
        createSeat(j, leftPercent, topPercent, seatSizePercent);
      }
      return;
    }

    // Lógica para mesas rectangulares: posiciones predefinidas a lo largo del perímetro
    if (shape === 'rect') {
      const seatSize = 14;
      const positions = [
        { left: 15, top: 0 },   // asiento 0 (arriba)
        { left: 50, top: 0 },   // asiento 1 (arriba)
        { left: 85, top: 0 },   // asiento 2 (arriba)
        { left: 100, top: 25 }, // asiento 3 (derecha)
        { left: 100, top: 75 }, // asiento 4 (derecha)
        { left: 85, top: 100 }, // asiento 5 (abajo)
        { left: 50, top: 100 }, // asiento 6 (abajo)
        { left: 15, top: 100 }, // asiento 7 (abajo)
        { left: 0, top: 75 },   // asiento 8 (izquierda)
        { left: 0, top: 25 }    // asiento 9 (izquierda)
      ];
      for (let j = 0; j < seatCount; j++) {
        const pos = positions[j % positions.length];
        // Ajustar para centrar la silla según su tamaño
        const leftPercent = pos.left - seatSize / 2;
        const topPercent = pos.top - seatSize / 2;
        createSeat(j, leftPercent, topPercent, seatSize);
      }
      return;
    }
    // Mesas redondas (u otras formas): distribución circular
    let seatSizePercent;
    let radiusPercent;
    if (seatCount >= 13) {
      seatSizePercent = 10; // mesas grandes tienen sillas pequeñas
      radiusPercent = 45;
    } else {
      seatSizePercent = 14; // mesas de 10 tienen sillas más grandes
      radiusPercent = 42;
    }
    for (let j = 0; j < seatCount; j++) {
      const angle = (2 * Math.PI * j) / seatCount - Math.PI / 2;
      const leftPercent = 50 + radiusPercent * Math.cos(angle) - seatSizePercent / 2;
      const topPercent = 50 + radiusPercent * Math.sin(angle) - seatSizePercent / 2;
      createSeat(j, leftPercent, topPercent, seatSizePercent);
    }
  }

  // Actualiza la tabla de asignaciones a la derecha
  function updateAssignmentTable() {
    if (!assignmentTableBody) return;
    assignmentTableBody.innerHTML = '';
    for (let i = 0; i < TABLE_COUNT; i++) {
      const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
      for (let j = 0; j < seatCount; j++) {
        const guestId = tableAssignments[i][j];
        if (guestId !== null && guestId !== undefined) {
          const tr = document.createElement('tr');
          const tdTable = document.createElement('td');
          tdTable.textContent = i + 1;
          const tdName = document.createElement('td');
          tdName.textContent = defaultGuests[parseInt(guestId, 10)];
          tr.appendChild(tdTable);
          tr.appendChild(tdName);
          assignmentTableBody.appendChild(tr);
        }
      }
    }
  }

  // Exporta un archivo CSV con las asignaciones actuales
  if (exportButton) {
    exportButton.addEventListener('click', () => {
      let csvContent = 'Mesa,Invitado\n';
      for (let i = 0; i < TABLE_COUNT; i++) {
        const seatCount = tableSeatCounts[i] || SEATS_PER_TABLE;
        for (let j = 0; j < seatCount; j++) {
          const guestId = tableAssignments[i][j];
          if (guestId !== null && guestId !== undefined) {
            const name = defaultGuests[parseInt(guestId, 10)];
            csvContent += `${i + 1},${name}\n`;
          }
        }
      }
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'asignaciones.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  // Exporta la imagen del seating chart utilizando html2canvas
  if (exportImageButton) {
    exportImageButton.addEventListener('click', () => {
      const target = document.getElementById('floor-plan');
      if (!target || typeof html2canvas === 'undefined') return;
      // Genera una captura con mayor escala para mejor resolución
      html2canvas(target, { scale: 3, useCORS: true, backgroundColor: null }).then((canvas) => {
        const link = document.createElement('a');
        link.download = 'seating-chart.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    });
  }

  // Función para asignar un invitado a la primera silla libre de una mesa
  function assignGuestToTable(guestId, tableIndex) {
    const seatCount = tableSeatCounts[tableIndex] || SEATS_PER_TABLE;
    // Busca la primera silla vacía
    for (let seatIndex = 0; seatIndex < seatCount; seatIndex++) {
      if (tableAssignments[tableIndex][seatIndex] === null || tableAssignments[tableIndex][seatIndex] === undefined) {
        assignGuestToSeat(guestId, tableIndex, seatIndex);
        // Limpiar la referencia actual de arrastre tras la asignación
        currentDraggedGuestId = null;
        return;
      }
    }
    // Si no hay sillas libres, no se realiza la asignación
  }

  // Función para asignar un invitado a una silla específica de una mesa
  function assignGuestToSeat(guestId, tableIndex, seatIndex) {
    // Si el invitado ya está asignado a otra silla, lo removemos primero
    if (guestAssignment[guestId]) {
      const prevTable = guestAssignment[guestId].table;
      const prevSeat = guestAssignment[guestId].seat;
      if (prevTable !== tableIndex || prevSeat !== seatIndex) {
        // Elimina de la mesa anterior
        tableAssignments[prevTable][prevSeat] = null;
      }
    }
    // Si la silla objetivo está ocupada por otro invitado, lo eliminamos
    const existingGuestId = tableAssignments[tableIndex][seatIndex];
    if (existingGuestId !== null && existingGuestId !== undefined && existingGuestId !== guestId) {
      tableAssignments[tableIndex][seatIndex] = null;
      delete guestAssignment[existingGuestId];
    }
    // Actualiza la estructura de asignaciones
    tableAssignments[tableIndex][seatIndex] = guestId;
    guestAssignment[guestId] = { table: tableIndex, seat: seatIndex };
    // Actualiza el almacenamiento local
    updateLocalStorage();
    // Vuelve a pintar la interfaz
    renderGuests();
    renderTables();
    updateAssignmentTable();
    // Limpia la referencia del invitado arrastrado
    currentDraggedGuestId = null;
  }

  // Elimina a un invitado de una mesa específica
  function removeGuestFromTable(tableIndex, seatIndex, guestId) {
    tableAssignments[tableIndex][seatIndex] = null;
    delete guestAssignment[guestId];
    updateLocalStorage();
    renderGuests();
    renderTables();
    updateAssignmentTable();
  }

  // Maneja el inicio del arrastre desde la lista de invitados
  function handleGuestDragStart(e) {
    const id = e.currentTarget.dataset.id;
    currentDraggedGuestId = id;
    e.dataTransfer.setData('guest-id', id);
  }

  // Maneja el inicio del arrastre desde un asiento ocupado
  function handleSeatDragStart(e) {
    const guestId = e.currentTarget.dataset.guestId;
    const tableIndex = e.currentTarget.dataset.tableIndex;
    const seatIndex = e.currentTarget.dataset.seatIndex;
    currentDraggedGuestId = guestId;
    e.dataTransfer.setData('guest-id', guestId);
    e.dataTransfer.setData('from-table-index', tableIndex);
    e.dataTransfer.setData('from-seat-index', seatIndex);
  }

  // Maneja el fin del arrastre (para resetear estilos si se necesitara)
  function handleDragEnd(e) {
    // No limpiamos currentDraggedGuestId aquí para permitir asignar con un clic
    // El valor se restablecerá en assignGuestToSeat/assignGuestToTable
  }

  // Permitir eliminar un asiento soltándolo de vuelta en el panel de invitados
  guestPanel.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  guestPanel.addEventListener('drop', (e) => {
    e.preventDefault();
    const guestId = e.dataTransfer.getData('guest-id');
    const fromTable = e.dataTransfer.getData('from-table-index');
    const fromSeat = e.dataTransfer.getData('from-seat-index');
    if (guestId && fromTable !== '' && fromSeat !== '') {
      // Elimina la asignación de la mesa y devuelve al invitado
      removeGuestFromTable(parseInt(fromTable, 10), parseInt(fromSeat, 10), guestId);
    }
  });

  // Al cargar la página renderiza todo
  renderGuests();
  renderTables();
  updateAssignmentTable();
});

// Guarda las asignaciones en localStorage
function updateLocalStorage() {
  localStorage.setItem('tableAssignments', JSON.stringify(tableAssignments));
}

// Obtiene las iniciales o primeras palabras de un nombre completo para mostrar en el asiento
function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length >= 2) {
    return parts[0] + ' ' + parts[1][0] + '.';
  }
  return parts[0];
}

// Convierte un color hexadecimal a una representación rgba con opacidad.
// hex debe tener el formato "#RRGGBB". El parámetro alpha es un número
// entre 0 y 1 que indica la transparencia (0 = transparente, 1 = opaco).
function hexToRGBA(hex, alpha) {
  const bigint = parseInt(hex.replace('#', ''), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return 'rgba(' + r + ', ' + g + ', ' + b + ', ' + alpha + ')';
}