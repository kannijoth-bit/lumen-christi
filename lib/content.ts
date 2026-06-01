export const navLinks = [
  { label: "The House", href: "#house" },
  { label: "Excerpts", href: "#excerpts" },
  { label: "Voices", href: "#voices" },
  { label: "Meditations", href: "#meditations" },
  { label: "Journal", href: "#journal" },
];

export const stats = [
  { numeral: "1900", caption: "Years of the Christian Letter" },
  { numeral: "47", caption: "Volumes in the Quiet Library" },
  { numeral: "12", caption: "Vigils Kept Each Year" },
];

export type Excerpt = {
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  attribution: string;
  source: string;
  image: string;
  alt: string;
};

export const excerpts: Excerpt[] = [
  {
    number: "I",
    eyebrow: "On Joy & the Longing for Home",
    title: "If I find in myself a desire which no experience in this world can satisfy, the most probable explanation is that I was made for another world.",
    body: "Heaven is not a place, and not a state of mind; it is the country where the things that ought to be said are said. The whole sermon — every line of it — is there already, in the silence of the pew, in the dust on the book, in the candle waiting to be lit.",
    attribution: "C. S. Lewis",
    source: "Mere Christianity · 1952",
    image:
      "https://images.unsplash.com/photo-1502209524164-acea936639a2?auto=format&fit=crop&w=2000&q=80",
    alt: "Soft golden light breaking through a misty forest",
  },
  {
    number: "II",
    eyebrow: "On Wonder & the Defence of Things Seen",
    title: "The world will not perish for want of wonders, but for want of wonder.",
    body: "We have made a world out of explanations, and left nothing in it to be astonished at. The catechism of the senses has been answered so completely that the questions themselves have ceased to be heard; and the silence of those questions is the loudest thing in the chapel of the modern age.",
    attribution: "G. K. Chesterton",
    source: "The New Jerusalem · 1920",
    image:
      "https://images.unsplash.com/photo-1500964757637-c85e8a162699?auto=format&fit=crop&w=2000&q=80",
    alt: "First light of dawn over a still mountain ridge",
  },
  {
    number: "III",
    eyebrow: "On Pain & the Hiddenness of God",
    title: "Any God worth believing in must be a God who can be argued with — and who sometimes loses the argument.",
    body: "Faith is not the absence of doubt. It is the patient practice of walking through a room of unanswered questions and lighting, one by one, the candles you were given. Each flame is small; the dark is large. The work is the same as it was for the desert mothers, and it is the same work for us.",
    attribution: "Philip Yancey",
    source: "Disappointment with God · 1988",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=80",
    alt: "A single candle burning in a darkened chapel",
  },
];

export const voices = [
  {
    name: "C. S. Lewis",
    dates: "1898 — 1963",
    city: "Oxford",
    line: "The Oxford don who learned to call the long ache in the chest by its proper name: joy.",
  },
  {
    name: "G. K. Chesterton",
    dates: "1874 — 1936",
    city: "London",
    line: "The journalist who kept insisting the world was stranger, and kinder, than the newspapers let on.",
  },
  {
    name: "Philip Yancey",
    dates: "b. 1949",
    city: "Chicago",
    line: "The pilgrim who followed the question marks of faith and learned to write from inside them.",
  },
  {
    name: "Thomas Merton",
    dates: "1915 — 1968",
    city: "Kentucky",
    line: "The monk who listened to the silence until the silence began, slowly, to listen back.",
  },
  {
    name: "Dorothy L. Sayers",
    dates: "1893 — 1957",
    city: "Cambridge",
    line: "The translator of Dante who insisted, in the teeth of the century, that dogma was the mother of delight.",
  },
  {
    name: "Søren Kierkegaard",
    dates: "1813 — 1855",
    city: "Copenhagen",
    line: "The Dane who walked the cobbled streets of his city and discovered the leap of faith was a leap into the arms of a neighbour.",
  },
];

export const meditations = [
  {
    no: "01",
    title: "Of Rising Sun",
    body: "There is a moment, before the sun is fully over the wall, when the garden holds its breath. The dew is still on the ivy. The bells have not yet begun. To be awake at such an hour is to be handed a small, weightless proof that the world is being made, again, and that you have been allowed to watch.",
    image:
      "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?auto=format&fit=crop&w=2000&q=80",
    alt: "A rising sun at dawn over a quiet landscape",
  },
  {
    no: "02",
    title: "Of the Twilight Beach",
    body: "At the hour when the sand loses its colour, the long Atlantic grows quiet. The gulls go home. The wind turns. The old prayer the monks said at compline is the prayer the sea is saying now, in syllables too large for us to copy down: a slow, faithful, unfinished Magnificat.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80",
    alt: "A still twilight beach at the edge of evening",
  },
  {
    no: "03",
    title: "Of the Dark Wood",
    body: "Dense is the wood, and old, and full of small attentions. A bell of moss, a thin thread of water, a blackbird's single clear note. To walk into such a wood is to remember that the saints were always half-lost before they were half-found, and that the finding was not the point.",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2000&q=80",
    alt: "Deep dark dense natural vegetation in an old forest",
  },
];

export const journal = [
  {
    tag: "New for the Season",
    title: "A Field Guide to the Psalms of the Sea",
    blurb:
      "On the small theology of long shorelines, and what the tide teaches us about the weekly offices.",
    minutes: "9 min",
    image:
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=2000&q=80",
  },
  {
    tag: "From the Library",
    title: "Chesterton at the Breakfast Table",
    blurb:
      "On the sanity of the man who would not let the twentieth century be merely clever, and the seven mornings a week he kept writing against the wind.",
    minutes: "12 min",
    image:
      "https://images.unsplash.com/photo-1503424886307-b090341d25d1?auto=format&fit=crop&w=2000&q=80",
  },
  {
    tag: "Vigil",
    title: "Compline, in a Room with One Candle",
    blurb:
      "A practice, a short office, and a few words for the sleepless — from the tradition of the hours, kept quietly at home.",
    minutes: "6 min",
    image:
      "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&w=2000&q=80",
  },
];

export const principles = [
  {
    no: "01",
    title: "Attention is a Form of Prayer",
    body: "We are not in a hurry. The house keeps long hours and short sentences, and the room is lit mostly by what is read there.",
  },
  {
    no: "02",
    title: "The Old Books are the Young Books",
    body: "We turn, more often than not, to writers who died before we were born. They are livelier company than most of the living.",
  },
  {
    no: "03",
    title: "Beauty is Not a Decoration",
    body: "It is one of the ways the world tells the truth about itself. We have tried to furnish this place accordingly.",
  },
  {
    no: "04",
    title: "Silence Has the Last Word",
    body: "The chapel is at the back of the house. It is the smallest room and the oldest. The door is never locked.",
  },
];
