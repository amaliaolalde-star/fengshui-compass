export type SpaceCard = {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  threeSimpleIdeasTitle: string;
  threeSimpleIdeas: string[];
  highlightLineTitle?: string;
  highlightLine: string;
  todayTitle: string;
  todaySteps: string[];
  iconName: string;
  accentColor: string;
  category: "orientation" | "object" | "rhythm";
};

export const cardsEs: SpaceCard[] = [
  {
    id: "orient",
    number: 0,
    title: "Cómo orientarte antes de mover nada",
    subtitle: "Primero mira. Luego entiende. Después actúa.",
    threeSimpleIdeasTitle: "Tres ideas simples",
    threeSimpleIdeas: [
      "Ubicación: Antes de cambiar cosas, ubica dónde estás. ¿Dónde queda el norte en tu espacio?",
      "Mirada: Observa sin juzgar. Mira entradas, luz, recorridos y apoyos.",
      "Ritmo: No hay prisa. Un buen cambio empieza con una buena observación."
    ],
    highlightLineTitle: "Frase breve",
    highlightLine: "Orientarte es empezar a ordenar por dentro y por fuera.",
    todayTitle: "Hoy:",
    todaySteps: [
      "Usa la Brújula para ubicar el norte.",
      "Da una vuelta lenta por tu espacio.",
      "Nota qué ves primero al entrar y por dónde caminas más.",
      "Anótalo. Aún no muevas nada."
    ],
    iconName: "compass",
    accentColor: "#E5C9A2",
    category: "orientation"
  }
];
{
  id: "compass",
  number: 1,
  title: "Conceptos básicos de la rosa de los vientos",
  subtitle: "Norte, sur, oriente y poniente: poner nombre aclara el espacio.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Nombres que orientan: Norte, sur, oriente y poniente no son teoría; son referencias vivas dentro de tu casa.",
    "Un punto fijo: Encuentra el norte una vez y úsalo como ancla para leer todo el espacio.",
    "Relaciones: Cada pared y cada objeto se entiende mejor cuando sabes hacia dónde mira."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Cuando sabes dónde está el norte, el espacio deja de ser un laberinto.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Abre la Brújula y localiza el norte en tu espacio.",
    "Nombra en voz alta cada dirección: norte, sur, oriente y poniente.",
    "Marca mentalmente (o en un papel) qué pared corresponde a cada dirección.",
    "Observa cómo cambia tu percepción al poner nombre a cada lado."
  ],
  iconName: "navigation",
  accentColor: "#C9D7E8",
  category: "orientation"
}
{
  id: "rising-setting",
  number: 2,
  title: "Sol naciente / Sol poniente (la casa “mira” una dirección)",
  subtitle: "La luz revela hacia dónde se abre tu espacio.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "La casa también mira: Un espacio no solo está en un lugar, también se orienta hacia algún lado.",
    "Luz de la mañana y de la tarde: Observa qué pared recibe el amanecer y cuál el atardecer.",
    "Sensación y uso: La dirección hacia la que 'mira' tu casa influye en cómo se siente y cómo se habita."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "La luz te dice hacia dónde se abre tu casa.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Observa por dónde entra el sol por la mañana.",
    "Observa por dónde entra la luz al atardecer.",
    "Identifica qué pared o qué ventana recibe cada momento del día.",
    "Anota: tu casa 'mira' hacia donde recibe más presencia de luz."
  ],
  iconName: "sun",
  accentColor: "#EFD9A8",
  category: "orientation"
}
    "Simplicidad alrededor: Menos objetos cerca de la cama ayudan a que el cuerpo realmente descanse."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Cuando la cama está bien ubicada, el cuerpo por fin se suelta.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Mira tu cama desde la puerta: ¿puedes verla sin que esté directamente alineada con la entrada?",
    "Revisa qué hay detrás de tu cabeza: pared, respaldo, ventana o vacío.",
    "Quita un objeto innecesario de alrededor de la cama.",
    "Nota si el espacio se siente más tranquilo."
  ],
  iconName: "bed",
  accentColor: "#E6C7C2",
  category: "object"
}
{
  id: "facing-being",
  number: 3,
  title: "“Mirar” no es lo mismo que “estar”",
  subtitle: "Tu posición y tu dirección cuentan historias distintas.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Estar es ubicación: Es el lugar físico donde te colocas dentro del espacio.",
    "Mirar es dirección: Es hacia dónde apunta tu cuerpo y tu atención.",
    "Ambas importan: Un mismo lugar se vive distinto según hacia dónde miras."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "No es lo mismo dónde estás que hacia dónde miras.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Párate en la puerta de una habitación y nota hacia dónde mira tu cuerpo.",
    "Camina unos pasos y vuelve a detenerte: observa si cambia tu dirección.",
    "Siéntate en una silla y nota qué tienes enfrente.",
    "Anota la diferencia entre el lugar donde estás y la dirección hacia la que miras."
  ],
  iconName: "arrows",
  accentColor: "#D1D7C9",
  category: "orientation"
}
{
  id: "bed",
  number: 4,
  title: "Cama: base del descanso",
  subtitle: "Dormir bien es el primer acto de orden.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Ver la puerta: Coloca la cama de modo que puedas ver la entrada sin quedar directamente en línea con ella.",
    "Apoyo detrás: Un respaldo firme o una pared sólida detrás de la cabeza dan sensación de sostén.",
    "Simplicidad alrededor: Menos objetos cerca de la cama ayudan a que el cuerpo realmente descanse."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Cuando la cama está bien ubicada, el cuerpo por fin se suelta.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Mira tu cama desde la puerta: ¿puedes verla sin que esté directamente alineada con la entrada?",
    "Revisa qué hay detrás de tu cabeza: pared, respaldo, ventana o vacío.",
    "Quita un objeto innecesario de alrededor de la cama.",
    "Nota si el espacio se siente más tranquilo."
  ],
  iconName: "bed",
  accentColor: "#E6C7C2",
  category: "object"
}
{
  id: "desk",
  number: 5,
  title: "Escritorio: ver sin quedar expuesto",
  subtitle: "Trabajar con apoyo cambia la calidad de tu atención.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Vista a la entrada: Coloca el escritorio de modo que puedas ver quién entra sin estar directamente en línea con la puerta.",
    "Respaldo sólido: Tener una pared o un mueble firme detrás da sensación de apoyo y estabilidad.",
    "Orden funcional: Deja a la vista solo lo que usas; lo demás distrae."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Ver el espacio y sentir respaldo ordena la mente.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Siéntate en tu escritorio y nota si puedes ver la puerta.",
    "Observa qué tienes detrás de ti: ¿pared, ventana o pasillo?",
    "Retira un objeto que no uses del área de trabajo.",
    "Ajusta ligeramente la posición y nota si tu postura se siente más cómoda."
  ],
  iconName: "desk",
  accentColor: "#C6D8CE",
  category: "object"
}
{
  id: "door",
  number: 6,
  title: "Puerta: por donde entra la vida",
  subtitle: "La entrada marca el tono de todo el espacio.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Apertura real: La puerta debe poder abrirse por completo sin obstáculos.",
    "Primer mensaje: Lo que ves al entrar influye en cómo se siente todo el lugar.",
    "Flujo sencillo: Una entrada despejada invita a pasar y a quedarse."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Si la entrada respira, la casa también.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Abre tu puerta principal y nota si algo la estorba.",
    "Despeja el área inmediata de la entrada.",
    "Observa qué es lo primero que ves al entrar.",
    "Haz un pequeño ajuste para que ese primer vistazo sea más amable."
  ],
  iconName: "door",
  accentColor: "#E3D0B6",
  category: "object"
}
{
  id: "mirror",
  number: 7,
  title: "Espejo: cuándo ayuda / cuándo inquieta",
  subtitle: "Lo que refleja también organiza (o desordena) la energía.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Lo que duplica importa: Un espejo siempre está amplificando algo del espacio.",
    "Evitar reflejos incómodos: Puertas, desorden o ángulos duros se sienten más fuertes cuando se reflejan.",
    "Usarlo a favor: Un buen espejo puede traer luz y ampliar lo que ya es agradable."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "El espejo no es neutro: potencia lo que mira.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Mira qué refleja tu espejo principal.",
    "Pregúntate si eso que duplica te gusta ver.",
    "Si refleja algo incómodo, prueba moverlo o cubrirlo por un momento.",
    "Si refleja algo bonito, deja que lo amplifique."
  ],
  iconName: "mirror",
  accentColor: "#D7C9E3",
  category: "object"
}
{
  id: "light",
  number: 8,
  title: "Luz y lámparas: despertar o calmar un espacio",
  subtitle: "La luz cambia el ánimo antes de que lo notes.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Tipo de luz: Una luz fría activa; una luz cálida invita a descansar.",
    "Dirección importa: Iluminar desde arriba, desde un costado o desde atrás crea sensaciones distintas.",
    "Capas de luz: Mejor varias fuentes suaves que una sola muy fuerte."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "La luz es una forma de ritmo dentro del espacio.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Observa qué tipo de luz tienes en la habitación principal.",
    "Prueba encender solo una lámpara secundaria.",
    "Nota cómo cambia el ambiente con menos o con otra luz.",
    "Elige una bombilla o una lámpara que haga el espacio más amable."
  ],
  iconName: "lamp",
  accentColor: "#F0E2B6",
  category: "rhythm"
}
{
  id: "clutter",
  number: 9,
  title: "Desorden y acumulación: lo que bloquea la vida",
  subtitle: "Lo que se queda estancado ocupa espacio en el cuerpo y en la mente.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "No es moral, es físico: El desorden no es 'malo', pero sí pesa y frena el movimiento.",
    "Pequeños gestos cuentan: No hace falta ordenar todo; una superficie basta para empezar.",
    "Lo que no usas también habla: Cada objeto sin función roba un poco de aire al espacio."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Despejar es hacer espacio para que algo nuevo pueda entrar.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Elige una sola superficie: mesa, repisa o buró.",
    "Retira todo lo que no uses ahí.",
    "Limpia ese espacio y deja solo lo esencial.",
    "Detente. Nota cómo cambia la sensación del lugar."
  ],
  iconName: "broom",
  accentColor: "#C7C1B8",
  category: "rhythm"
}
{
  id: "window",
  number: 10,
  title: "Ventanas: abrir, filtrar, cuidar",
  subtitle: "La ventana regula cuánto mundo entra en tu casa.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Abrir es renovar: Ventilar cambia el ánimo y limpia el aire del espacio.",
    "Filtrar es elegir: Cortinas o persianas no bloquean; ajustan la cantidad de luz y mirada.",
    "Cuidar el borde: El área alrededor de la ventana influye en cómo circula la luz."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Una ventana bien tratada es una respiración para la casa.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Abre una ventana por unos minutos y deja entrar aire nuevo.",
    "Observa si la luz entra de forma directa o filtrada.",
    "Si es demasiado intensa, prueba con una cortina o tela ligera.",
    "Ordena el borde de la ventana para que la luz llegue sin obstáculos."
  ],
  iconName: "window",
  accentColor: "#C9D7E8",
  category: "rhythm"
}
{
  id: "plants",
  number: 11,
  title: "Plantas: vida en movimiento",
  subtitle: "Lo vivo cambia la atmósfera de un lugar.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Presencia viva: Una planta trae ritmo, crecimiento y variación al espacio.",
    "Cuidado antes que cantidad: Mejor pocas plantas bien atendidas que muchas descuidadas.",
    "Ubicación sensible: Cada planta responde distinto a la luz, al aire y al paso de las personas."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Cuidar una planta es cuidar el pulso del espacio.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Mira tus plantas (o el lugar donde podría haber una).",
    "Riega o limpia las hojas de una de ellas.",
    "Cambia una planta de lugar si notas que no está cómoda.",
    "Observa cómo lo vivo cambia la sensación del espacio."
  ],
  iconName: "leaf",
  accentColor: "#C6D8CE",
  category: "rhythm"
}
{
  id: "plants",
  number: 11,
  title: "Plantas: vida en movimiento",
  subtitle: "Lo vivo cambia la atmósfera de un lugar.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Presencia viva: Una planta trae ritmo, crecimiento y variación al espacio.",
    "Cuidado antes que cantidad: Mejor pocas plantas bien atendidas que muchas descuidadas.",
    "Ubicación sensible: Cada planta responde distinto a la luz, al aire y al paso de las personas."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Cuidar una planta es cuidar el pulso del espacio.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Mira tus plantas (o el lugar donde podría haber una).",
    "Riega o limpia las hojas de una de ellas.",
    "Cambia una planta de lugar si notas que no está cómoda.",
    "Observa cómo lo vivo cambia la sensación del espacio."
  ],
  iconName: "leaf",
  accentColor: "#C6D8CE",
  category: "rhythm"
}
{
  id: "daily-rhythm",
  number: 13,
  title: "Ritmo del día: luz, sombra y uso del espacio",
  subtitle: "El mismo lugar cambia según la hora.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Mañana, tarde y noche: Un espacio no se vive igual a todas horas.",
    "Luz y sombra guían: Observa cuándo un lugar se vuelve activo y cuándo pide calma.",
    "Ajustes pequeños bastan: Mover una lámpara o una silla puede acompañar mejor el ritmo."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Escuchar el ritmo del día hace que el espacio trabaje contigo.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Observa una misma habitación en dos momentos distintos del día.",
    "Nota cómo cambia la luz y tu forma de usarla.",
    "Haz un pequeño ajuste (una lámpara, una cortina, una silla).",
    "Comprueba si el espacio se siente más acorde al momento."
  ],
  iconName: "clock",
  accentColor: "#E8DCC9",
  category: "rhythm"
}
{
  id: "integration",
  number: 14,
  title: "Cierre del ciclo: integrar sin prisa",
  subtitle: "No todo cambio es movimiento: también hay asentamiento.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Menos es más: No necesitas aplicar todo al mismo tiempo.",
    "Dejar que asiente: Un espacio nuevo necesita unos días para sentirse.",
    "Escuchar el cuerpo: Tu comodidad es una guía más fiable que cualquier regla."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Integrar es dejar que el espacio se vuelva tuyo.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Mira lo que ya cambiaste durante este recorrido.",
    "Elige una cosa que decidas no tocar por ahora.",
    "Siéntate un momento en silencio en tu espacio.",
    "Nota si algo en ti se acomoda junto con la casa."
  ],
  iconName: "check-circle",
  accentColor: "#D9E2D0",
  category: "rhythm"
}
{
  id: "phase-2",
  number: 15,
  title: "Transición a la Fase 2",
  subtitle: "Ahora que miras distinto, puedes empezar a mover.",
  threeSimpleIdeasTitle: "Tres ideas simples",
  threeSimpleIdeas: [
    "Primero la mirada: Ya aprendiste a leer tu espacio antes de intervenir.",
    "Cambios con sentido: Lo que muevas ahora tendrá dirección, no será impulso.",
    "Proceso continuo: Este no es un final, es un cambio de etapa."
  ],
  highlightLineTitle: "Frase breve",
  highlightLine: "Cuando cambia tu forma de ver, cambia tu forma de habitar.",
  todayTitle: "Hoy:",
  todaySteps: [
    "Revisa mentalmente el recorrido que hiciste por estas cartas.",
    "Elige un solo cambio pequeño que sí quieras hacer ahora.",
    "Hazlo con calma, sin prisa.",
    "Cuando quieras, continúa a la Fase 2."
  ],
  iconName: "arrow-right-circle",
  accentColor: "#E5C9A2",
  category: "rhythm"
}

