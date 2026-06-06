export const QUESTIONS = [
  {
    q: "Are humans fundamentally good or bad?",
    sub: "Answer based on instinct, not what sounds right.",
    choices: [
      { label: "Fundamentally good", val: "good" },
      { label: "Fundamentally bad", val: "bad" },
      { label: "Neither — context decides", val: "neutral" },
      { label: "The question itself is wrong", val: "beyond" },
    ],
  },
  {
    q: "Individual freedom or social order — which matters more?",
    sub: "",
    choices: [
      { label: "Individual freedom above all", val: "free" },
      { label: "Order makes freedom possible", val: "order" },
      { label: "Balance between the two", val: "bal" },
      { label: "Both are constructs", val: "ill" },
    ],
  },
  {
    q: "Can lying be justified for a good outcome?",
    sub: "",
    choices: [
      { label: "Yes — outcomes define right and wrong", val: "util" },
      { label: "No — lying is always wrong", val: "deont" },
      { label: "Depends on the situation", val: "ctx" },
      { label: "Depends on what 'good' means", val: "meta" },
    ],
  },
  {
    q: "Is helping strangers a moral duty?",
    sub: "",
    choices: [
      { label: "Yes, an unconditional duty", val: "duty" },
      { label: "A good thing, but not required", val: "choice" },
      { label: "Required within reasonable limits", val: "range" },
      { label: "You must care for yourself first", val: "self" },
    ],
  },
  {
    q: "Can the world be changed?",
    sub: "",
    choices: [
      { label: "Yes — individual action matters", val: "agency" },
      { label: "Large structures drive change", val: "struct" },
      { label: "Slowly, yes", val: "grad" },
      { label: "It looks like change but nothing shifts", val: "cynic" },
    ],
  },
  {
    q: "What does real wealth mean to you?",
    sub: "",
    choices: [
      { label: "Financial security and freedom", val: "eco" },
      { label: "Relationships and love", val: "rel" },
      { label: "Growth and self-realization", val: "grow" },
      { label: "Presence in the current moment", val: "now" },
    ],
  },
  {
    q: "When opinions clash, what do you do?",
    sub: "",
    choices: [
      { label: "Try to convince the other person", val: "conv" },
      { label: "Try to learn from them", val: "learn" },
      { label: "Look for common ground", val: "bridge" },
      { label: "Push deeper to find the real disagreement", val: "clash" },
    ],
  },
]

export const TYPES = {
  Nova: {
    sym: "✦",
    subtitle: "supernova — the one who collides",
    desc: "You do not fear clashing. You believe truth lives in friction. Your creed will change — and that is the point.",
    creed: [
      "Truth is found in collision, not consensus.",
      "The self is not fixed — it is a direction.",
      "To clash is to respect the other enough to disagree.",
    ],
    color: "#EF9F27",
    bg: "#412402",
  },
  Anchor: {
    sym: "◈",
    subtitle: "black hole — unmovable belief",
    desc: "Your convictions run deep. Repeated clashes will not move you — and that resistance is a kind of strength others orbit.",
    creed: [
      "A belief untested is not a belief.",
      "Stability is not stubbornness — it is groundedness.",
      "The loudest voice is rarely the most certain.",
    ],
    color: "#378ADD",
    bg: "#042C53",
  },
  Bridge: {
    sym: "⊕",
    subtitle: "wormhole — the integrator",
    desc: "You see the third path others miss. When planets collide, you find the synthesis. Opiniverse needs you most.",
    creed: [
      "Understanding is not the same as agreement.",
      "Every conflict contains a hidden shared premise.",
      "The space between positions is where progress lives.",
    ],
    color: "#1D9E75",
    bg: "#04342C",
  },
  Drifter: {
    sym: "◯",
    subtitle: "wandering planet — the open one",
    desc: "Your position shifts with every encounter — not from weakness, but from genuine openness.",
    creed: [
      "Certainty is a destination, not a starting point.",
      "A changed mind is evidence of listening.",
      "The journey through ideas matters more than the answer.",
    ],
    color: "#888780",
    bg: "#2C2C2A",
  },
} as const

export function calcType(answers: string[]): keyof typeof TYPES {
  const clash = answers.filter(a => ['clash','bad','util','conv','cynic'].includes(a)).length
  const anch  = answers.filter(a => ['deont','order','duty','struct'].includes(a)).length
  const brid  = answers.filter(a => ['bridge','bal','learn'].includes(a)).length
  if (clash >= 3) return 'Nova'
  if (anch  >= 3) return 'Anchor'
  if (brid  >= 3) return 'Bridge'
  return 'Drifter'
}
