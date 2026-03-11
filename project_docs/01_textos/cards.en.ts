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
export const cardsEn: SpaceCard[] = [
  {
    id: "orient",
    number: 0,
    title: "How to orient yourself before moving anything",
    subtitle: "First look. Then understand. Then act.",
    threeSimpleIdeasTitle: "Three simple ideas",
    threeSimpleIdeas: [
      "Location: Before changing anything, locate yourself. Where is north in your space?",
      "Observation: Look without judging. Notice entrances, light, pathways, and support.",
      "Pace: No rush. A good change starts with good observation."
    ],
    highlightLineTitle: "Short line",
    highlightLine: "Orienting yourself is the first step to ordering inside and out.",
    todayTitle: "Today:",
    todaySteps: [
      "Use the Compass to find north.",
      "Walk slowly around your space.",
      "Notice what you see first when you enter and where you naturally walk.",
      "Write it down. Don’t move anything yet."
    ],
    iconName: "compass",
    accentColor: "#E5C9A2",
    category: "orientation"
  }
];
{
  id: "compass",
  number: 1,
  title: "Basic concepts of the compass rose",
  subtitle: "North, south, east, and west: naming directions clarifies space.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Names that orient: North, south, east, and west are not theory; they are living references in your home.",
    "One fixed point: Find north once and use it as an anchor to read the whole space.",
    "Relationships: Every wall and every object makes more sense when you know which way it faces."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "When you know where north is, the space stops being a maze.",
  todayTitle: "Today:",
  todaySteps: [
    "Open the Compass and locate north in your space.",
    "Say each direction out loud: north, south, east, and west.",
    "Mentally (or on paper) mark which wall corresponds to each direction.",
    "Notice how your perception changes when each side has a name."
  ],
  iconName: "navigation",
  accentColor: "#C9D7E8",
  category: "orientation"
}
{
  id: "rising-setting",
  number: 2,
  title: "Rising sun / Setting sun (the house “faces” a direction)",
  subtitle: "Light shows where your space opens.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "The house also faces: A space is not only located somewhere; it also opens toward a direction.",
    "Morning and evening light: Notice which wall receives sunrise and which receives sunset.",
    "Feeling and use: The direction your home “faces” influences how it feels and how it is used."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "Light tells you where your home opens.",
  todayTitle: "Today:",
  todaySteps: [
    "Notice where the sun enters in the morning.",
    "Notice where light comes in at sunset.",
    "Identify which wall or window receives each moment of the day.",
    "Write it down: your home “faces” where it receives the strongest presence of light."
  ],
  iconName: "sun",
  accentColor: "#EFD9A8",
  category: "orientation"
}
{
  id: "facing-being",
  number: 3,
  title: "“Facing” is not the same as “being”",
  subtitle: "Your position and your direction tell different stories.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Being is location: It’s the physical spot where you place yourself in the space.",
    "Facing is direction: It’s where your body and your attention point.",
    "Both matter: The same place feels different depending on where you face."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "Where you are is not the same as where you look.",
  todayTitle: "Today:",
  todaySteps: [
    "Stand at a doorway and notice where your body is facing.",
    "Walk a few steps and stop again: see if your direction changes.",
    "Sit on a chair and notice what is in front of you.",
    "Write down the difference between where you are and where you face."
  ],
  iconName: "arrows",
  accentColor: "#D1D7C9",
  category: "orientation"
}
{
  id: "facing-being",
  number: 3,
  title: "“Facing” is not the same as “being”",
  subtitle: "Your position and your direction tell different stories.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Being is location: It’s the physical spot where you place yourself in the space.",
    "Facing is direction: It’s where your body and your attention point.",
    "Both matter: The same place feels different depending on where you face."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "Where you are is not the same as where you look.",
  todayTitle: "Today:",
  todaySteps: [
    "Stand at a doorway and notice where your body is facing.",
    "Walk a few steps and stop again: see if your direction changes.",
    "Sit on a chair and notice what is in front of you.",
    "Write down the difference between where you are and where you face."
  ],
  iconName: "arrows",
  accentColor: "#D1D7C9",
  category: "orientation"
}{
  id: "bed",
  number: 4,
  title: "The bed: the base of rest",
  subtitle: "Where you sleep, your body learns to trust again.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Support: The bed should feel protected, not exposed.",
    "View: If possible, see the door without being directly in its line.",
    "Simplicity: Around the bed, less is more. Rest needs space."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "A well-placed bed teaches the body to rest.",
  todayTitle: "Today:",
  todaySteps: [
    "Stand by your bed and notice how your body feels there.",
    "Check if you can see the door without being in front of it.",
    "Remove one unnecessary object from around the bed.",
    "Lie down and notice if the space feels calmer."
  ],
  iconName: "bed",
  accentColor: "#E6C7C2",
  category: "object"
}
{
  id: "facing-being",
  number: 4,
  title: "Facing is not the same as being",
  subtitle: "Direction and position are two different things.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Direction: A room can face a direction. That is where it 'looks'.",
    "Position: You are standing in a specific spot. That is where you 'are'.",
    "Clarity: When you separate these two, the space becomes easier to read."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "First read the place. Then locate yourself in it.",
  todayTitle: "Today:",
  todaySteps: [
    "Stand at the doorway of a room.",
    "Notice where the room is facing.",
    "Notice where you are standing in the plan.",
    "Say it out loud: 'The space faces… I am standing in…'"
  ],
  iconName: "arrows",
  accentColor: "#D1D7C9",
  category: "orientation"
}
{
  id: "desk",
  number: 5,
  title: "The desk: seeing without being exposed",
  subtitle: "Work flows better when you feel supported.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Position: Try to see the room while you work.",
    "Support: A wall or solid surface behind you gives calm.",
    "Order: Keep only what you truly need on the desk."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "When you feel supported, your mind works with more ease.",
  todayTitle: "Today:",
  todaySteps: [
    "Sit at your desk and notice what you see in front of you.",
    "If you can, turn the desk to see the room.",
    "Clear one small area of the desk.",
    "Work for a few minutes and notice if you feel more at ease."
  ],
  iconName: "desk",
  accentColor: "#C6D8CE",
  category: "object"
}
{
  id: "door",
  number: 6,
  title: "The door: where life enters",
  subtitle: "Every arrival begins here.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Openness: The door should open fully, without obstacles.",
    "First impression: What you see when you enter sets the tone of the space.",
    "Care: A clear, clean entrance invites movement and renewal."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "When the entrance is clear, life flows more easily.",
  todayTitle: "Today:",
  todaySteps: [
    "Stand at your door and notice how it feels to enter.",
    "Remove one object that blocks or crowds the entrance.",
    "Open and close the door slowly, feeling the movement.",
    "Notice if the space feels more welcoming."
  ],
  iconName: "door",
  accentColor: "#E3D0B6",
  category: "object"
}{
  id: "mirror",
  number: 7,
  title: "The mirror: when it helps, when it disturbs",
  subtitle: "What it reflects also shapes how you feel.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Reflection: A mirror doubles whatever it shows—light or clutter.",
    "Position: Avoid placing it where it startles or overwhelms you.",
    "Intention: Use mirrors to expand calm, not tension."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "A mirror should return peace, not noise.",
  todayTitle: "Today:",
  todaySteps: [
    "Look at what your mirror reflects most of the time.",
    "If it shows clutter or harsh angles, consider moving it.",
    "Clean the mirror slowly, with attention.",
    "Notice how the space feels after the change."
  ],
  iconName: "mirror",
  accentColor: "#D7C9E3",
  category: "object"
}{
  id: "light",
  number: 8,
  title: "Light and lamps: awakening or calming a space",
  subtitle: "Light changes how a room breathes.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Warm or cool: Different light tones invite different moods.",
    "Direction: Where light comes from matters as much as its intensity.",
    "Layers: One main light plus one soft light often feels better."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "Light is the simplest way to change how a space feels.",
  todayTitle: "Today:",
  todaySteps: [
    "Turn on your main light and notice how the room feels.",
    "Add or switch on one softer lamp.",
    "Move the lamp slightly to change shadows.",
    "Notice if the space feels more awake or more calm."
  ],
  iconName: "lamp",
  accentColor: "#F
  {
  id: "clutter",
  number: 9,
  title: "Clutter: what blocks life",
  subtitle: "What accumulates also weighs on you.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Flow: Too many objects stop movement and attention.",
    "Small steps: You don’t need to clear everything at once.",
    "Choice: Keeping less makes what remains more visible."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "Clearing a little space often clears the mind too.",
  todayTitle: "Today:",
  todaySteps: [
    "Choose one small surface (a table, a shelf, a corner).",
    "Remove everything that doesn’t truly belong there.",
    "Put back only what you really use or love.",
    "Notice how the space and your body feel afterward."
  ],
  iconName: "broom",
  accentColor: "#C7C1B8",
  category: "rhythm"
}{
  id: "flow",
  number: 10,
  title: "Movement and flow: how you walk through your space",
  subtitle: "A house is also a path.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Paths: Notice where you walk most and where you avoid passing.",
    "Obstacles: Corners and furniture shape how your body moves.",
    "Ease: A good flow feels natural, not forced."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "When movement is easy, the space feels kinder.",
  todayTitle: "Today:",
  todaySteps: [
    "Walk slowly through one room and notice your path.",
    "See where you have to dodge or stop.",
    "Move one small object to open the way.",
    "Walk again and feel the difference."
  ],
  iconName: "footsteps",
  accentColor: "#DCE6E0",
  category: "rhythm"
}{
  id: "windows",
  number: 11,
  title: "Windows and curtains: letting the space breathe",
  subtitle: "What you open or close changes how the day enters.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Light and air: Windows are the lungs of the house.",
    "Control: Curtains don’t block life; they help you shape it.",
    "Balance: Open when you need clarity, close when you need rest."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "To breathe well, a space needs both opening and shelter.",
  todayTitle: "Today:",
  todaySteps: [
    "Open a window and notice the light and air.",
    "Adjust a curtain to soften or focus the light.",
    "Sit for a minute and feel the change in the room.",
    "Choose the position that feels kinder to your body."
  ],
  iconName: "window",
  accentColor: "#CFE1EA",
  category: "rhythm"
}{
  id: "plants",
  number: 12,
  title: "Plants: living presence in the space",
  subtitle: "Something alive changes how a room feels.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Life: A plant brings movement, growth, and time into a room.",
    "Care: What you care for also cares for the space.",
    "Place: Light and water matter more than decoration."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "A plant is a quiet reminder that the space is alive.",
  todayTitle: "Today:",
  todaySteps: [
    "Look at the plants you already have, or choose one small plant.",
    "Place it where it can receive light without being in the way.",
    "Water it or clean its leaves gently.",
    "Notice how the room feels with this living presence."
  ],
  iconName: "plant",
  accentColor: "#CFE6D3",
  category: "rhythm"
}{
  id: "daily-rhythm",
  number: 13,
  title: "Daily rhythm: light, shadow, and use of space",
  subtitle: "The same place changes with the hour.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Morning, afternoon, night: A space is not lived the same way at every hour.",
    "Light and shadow guide: Notice when a place feels active and when it asks for rest.",
    "Small adjustments are enough: Moving a lamp or a chair can better follow the rhythm."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "Listening to the day’s rhythm lets the space work with you.",
  todayTitle: "Today:",
  todaySteps: [
    "Look at the same room at two different times of day.",
    "Notice how light changes and how you use the space.",
    "Make one small adjustment (a lamp, a curtain, or a chair).",
    "See if the space feels more in tune with the moment."
  ],
  iconName: "clock",
  accentColor: "#E8DCC9",
  category: "rhythm"
}{
  id: "integration",
  number: 14,
  title: "Closing the cycle: integrate without hurry",
  subtitle: "Not every change is movement; some changes are settling.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "Less is more: You don’t need to apply everything at once.",
    "Let it settle: A renewed space needs a few days to be felt.",
    "Listen to the body: Your comfort is a more reliable guide than any rule."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "Integrating is letting the space become yours.",
  todayTitle: "Today:",
  todaySteps: [
    "Look at what you have already changed during this journey.",
    "Choose one thing you decide not to touch for now.",
    "Sit quietly in your space for a moment.",
    "Notice if something in you settles together with the house."
  ],
  iconName: "check-circle",
  accentColor: "#D9E2D0",
  category: "rhythm"
}{
  id: "phase-2",
  number: 15,
  title: "Transition to Phase 2",
  subtitle: "Now that you see differently, you can begin to move.",
  threeSimpleIdeasTitle: "Three simple ideas",
  threeSimpleIdeas: [
    "First, the gaze: You’ve learned to read your space before intervening.",
    "Changes with meaning: What you move now has direction, not impulse.",
    "An ongoing process: This is not an ending; it is a change of stage."
  ],
  highlightLineTitle: "Short line",
  highlightLine: "When the way you see changes, the way you inhabit changes too.",
  todayTitle: "Today:",
  todaySteps: [
    "Mentally review the path you walked through these cards.",
    "Choose one small change you truly want to make now.",
    "Do it slowly, without hurry.",
    "When you’re ready, continue to Phase 2."
  ],
  iconName: "arrow-right-circle",
  accentColor: "#E5C9A2",
  category: "rhythm"
}
