export type CardCategory = 'orientation' | 'object' | 'rhythm';

export type Card = {
  id: string;
  title: string;
  shortActionText: string;
  iconName: string;
  accentColor: string;
  category: CardCategory;
};

export const cards: Card[] = [

 // Carta 0
{
  id: 'orient',
  title: 'Cómo orientarte antes de mover nada',
  shortActionText: 'Pausa, respira y nota hacia dónde quiere mirar tu cuerpo.',
  iconName: 'compass',
  accentColor: '#E5C9A2',
  category: 'orientation',
},
{
  id: 'compass',
  title: 'Conceptos básicos de la rosa de los vientos',
  shortActionText: 'Encuentra el norte y nombra cada dirección en la habitación.',
  iconName: 'navigation',
  accentColor: '#C9D7E8',
  category: 'orientation',
},
{
  id: 'rising-setting',
  title: 'Sol naciente / Sol poniente (la casa "mira" una dirección)',
  shortActionText: 'Observa qué pared recibe el amanecer y cuál el atardecer.',
  iconName: 'sun',
  accentColor: '#EFD9A8',
  category: 'orientation',
},
{
  id: 'facing-being',
  title: '"Mirar" no es lo mismo que "estar"',
  shortActionText: 'Ponte en la puerta y siente hacia dónde miras.',
  iconName: 'arrows',
  accentColor: '#D1D7C9',
  category: 'orientation',
},
  {
    id: 'bed',
    title: 'Cama: base del descanso',
    shortActionText: 'Coloca la cama donde puedas ver la puerta sin quedar expuesto.',
    iconName: 'bed',
    accentColor: '#E6C7C2',
    category: 'object',
  },
  {
    id: 'desk',
    title: 'Escritorio: ver sin quedar expuesto',
    shortActionText: 'Gira tu escritorio para ver la habitación y sentirte apoyado.',
    iconName: 'desk',
    accentColor: '#C6D8CE',
    category: 'object',
  },
  {
    id: 'door',
    title: 'Puerta: por donde entra la vida',
    shortActionText: 'Despeja la entrada y deja que se abra por completo.',
    iconName: 'door',
    accentColor: '#E3D0B6',
    category: 'object',
  },
  {
    id: 'mirror',
    title: 'Espejo: cuándo ayuda / cuándo inquieta',
    shortActionText: 'Mira qué refleja el espejo y suaviza ángulos duros.',
    iconName: 'mirror',
    accentColor: '#D7C9E3',
    category: 'object',
  },
  {
    id: 'light',
    title: 'Luz y lámparas: despertar o calmar un espacio',
    shortActionText: 'Elige una lámpara para iluminar o una bombilla más cálida.',
    iconName: 'lamp',
    accentColor: '#F0E2B6',
    category: 'rhythm',
  },
  {
    id: 'clutter',
    title: 'Desorden y acumulación: lo que bloquea la vida',
    shortActionText: 'Despeja una sola superficie y detente ahí.',
    iconName: 'broom',
    accentColor: '#C7C1B8',
    category: 'rhythm',
  },
];

export const cardMap: Record<string, Card> = cards.reduce((acc, card) => {
  acc[card.id] = card;
  return acc;
}, {} as Record<string, Card>);

export const mapPathIds = [
  'orient',
  'compass',
  'rising-setting',
  'facing-being',
  'bed',
  'desk',
  'door',
  'mirror',
  'light',
  'clutter',
];
