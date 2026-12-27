export interface PieceMeta {
  id: string;
  label: string;
  description: string;
  name: string;
  promptName: string;
  aspectRatio: number;
  category: 'clothes' | 'jewellery' | 'footwear' | 'bags';
}

export interface DayInfo {
  day: number;
  date: string;
  place: string;
  plan: string;
  dressRule?: string;
}

export interface Look {
  n: number;
  d: number;
  v: string;
  c: string[];
  j: string[];
  f: string;
  b: string | null;
  tip: string;
  s: string;
  swim?: boolean;
  hero?: boolean;
  under?: string;
  scarf?: boolean;
}

export interface BoardPlacement {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
}

const RAW_NAMES: Record<string, [string, string?]> = {
  'top-1': ['Raglan baby tee'],
  'top-2': ['Brazil jersey tank', 'black and green cropped jersey tank reading BRAZIL 23'],
  'top-4': ['Butter yellow tank', 'butter yellow cropped tank with a small black dragon graphic'],
  'top-5': ['Black square-neck tank', 'fitted black square-neck tank'],
  'top-6': ['Green Bonkers tee', 'cropped dark green raglan tee from the reference photos'],
  'top-7': ['Royal blue polo bodysuit', 'sleeveless royal blue polo bodysuit with a small red heart patch'],
  'top-8': ['Bambi baby tee', 'maroon baby tee with black raglan sleeves and a small Bambi graphic'],
  'top-12': ['Brown lace cami', 'dark brown lace-trim empire cami, worn loose'],
  'top-13': ['Cream textured top', 'cream textured high-neck sleeveless crop top'],
  'top-14': ['Blue gingham halter', 'blue gingham halter peplum top with a small white flower at the centre'],
  'top-15': ['Brown long-sleeve top', 'fitted dark brown long-sleeve top with an open back'],
  'top-18': ['Black halter top', 'plain black halter top'],
  'top-19': ['White halter top', 'plain white halter top'],
  'top-20': ['Black lace cami', 'black cami with lace cups'],
  'top-21': ['Green cowl halter', 'sage green cowl-neck halter top'],
  'bottom-2': ['Light denim shorts', 'light blue ripped denim shorts'],
  'bottom-4': ['Black sport shorts', 'black running shorts'],
  'bottom-5': ['Check boxer shorts', 'blue and black check boxer-style shorts'],
  'bottom-8': ['Cream crochet shorts', 'cream tiered crochet shorts'],
  'bottom-9': ['Black track pants', 'baggy black track pants from the reference photos'],
  'bottom-11': ['Light blue joggers', 'light blue wide-leg joggers'],
  'bottom-13': ['Red embroidered mini', 'dark red mini skirt with white embroidery and buttons'],
  'bottom-15': ['Off-white wide-leg trousers', 'off-white wide-leg trousers'],
  'bottom-17': ['Polka dot maxi skirt', 'black pleated maxi skirt with tiny white dots'],
  'bottom-18': ['Black lace maxi skirt', 'black tiered lace maxi skirt'],
  'dress-1': ['Ice blue satin mini', 'ice blue satin slip mini dress with a draped side'],
  'dress-2': ['Red strappy mini', 'bright red strappy mini dress with a draped side'],
  'dress-4': ['White lace corset mini', 'white lace corset mini dress, off-shoulder long lace sleeves, tiered ruffle skirt'],
  'dress-5': ['Pink halter mini', 'pale pink textured halter mini dress with a ruffle hem'],
  'dress-6': ['White lace maxi', 'white textured lace sleeveless maxi dress, fully lined'],
  'dress-7': ['Yellow ruffle maxi', 'soft yellow strappy maxi dress with ruffled bodice and hem'],
  'coord-1': ['Green embroidered co-ord', 'matching deep green embroidered set: one-shoulder crop top and wide-leg trousers'],
  'coord-2': ['Blue floral co-ord', 'matching white and blue floral set: tie-front crop top and maxi skirt'],
  'coord-3': ['Pink co-ord', 'matching pale pink cotton set: puff-sleeve top covering the shoulders and relaxed trousers'],
  'swimsuit-1': ['Black halter tankini', 'black ribbed halter tankini'],
  'swimsuit-2': ['Striped high-waist bikini', 'black and cream striped high-waist bikini'],
  'swimsuit-3': ['Yellow check one-piece', 'yellow and black check one-piece swimsuit'],
  'swimsuit-4': ['Blue bikini top and yellow wrap', 'cobalt blue bikini top and pale yellow lace-trim sarong'],
  'earring-1': ['Gold link earrings', 'chunky gold link drop earrings'],
  'earring-2': ['Pearl and gold ball hoops', 'pearl hoops with a gold ball'],
  'earring-6': ['Thin pearl hoops', 'thin gold hoops with one pearl'],
  'earring-7': ['Big thin gold hoops', 'large thin gold hoops'],
  'earring-10': ['Gold dome studs', 'gold dome studs'],
  'earring-12': ['Silver multi-hoops', 'silver multi-ring hoops'],
  'necklace-2': ['Coral bead necklace', 'fine coral bead and pearl necklace with crystal drops'],
  'necklace-3': ['Gold flower pendant', 'gold chain with a large gold flower pendant'],
  'necklace-4': ['Fine gold chain', 'fine gold chain with tiny black stones'],
  'bracelet-1': ['Gold padlock bracelet', 'chunky gold chain bracelet with a heart padlock'],
  'bracelet-3': ['Silver crystal bracelet', 'twisted silver crystal bracelet'],
  'bracelet-4': ['Wood and gold bangles', 'stack of one wooden and several thin gold bangles'],
  'ring-4': ['Gold chain ring'],
  'ring-5': ['Gold swirl ring'],
  'ring-6': ['Gold teardrop ring'],
  'ring-7': ['Wide gold ring'],
  'ring-10': ['Silver stone ring'],
  'footwear-1': ['Silver Nike trainers', 'silver Nike running trainers'],
  'footwear-2': ['Green Puma slides', 'dark green Puma slides'],
  'footwear-3': ['Beige woven flip-flops', 'flat beige woven flip-flops'],
  'footwear-4': ['Beige ballet flats', 'beige ballet flats with rope trim'],
  'footwear-5': ['Navy studded mules', 'navy studded mules with a clear block heel'],
  'bag-1': ['Cream shoulder bag', 'small cream leather shoulder bag'],
  'bag-2': ['Michael Kors crossbody', 'pale grey monogram crossbody with tan trim'],
};

const RAW_ITEMS: Record<string, [string, string, number]> = {
  'coord-1': ['Co-ord set 1', 'Green embroidered one-shoulder top and wide-leg trousers', 0.334],
  'coord-2': ['Co-ord set 2', 'White and blue floral top and maxi skirt', 0.348],
  'coord-3': ['Co-ord set 3', 'Pink puff-sleeve top and trousers', 0.428],
  'dress-1': ['Dress 1', 'Ice blue satin slip mini', 0.509],
  'dress-2': ['Dress 2', 'Red strappy mini', 0.498],
  'dress-4': ['Dress 4', 'White lace corset mini with long sleeves and ruffle skirt', 0.843],
  'dress-5': ['Dress 5', 'Pink textured halter mini with ruffle hem', 0.456],
  'dress-6': ['Dress 6', 'White lace maxi', 0.314],
  'dress-7': ['Dress 7', 'Yellow ruffled strappy maxi', 0.453],
  'top-2': ['Top 2', 'Black and green “Brazil 23” tank', 0.7],
  'top-4': ['Top 4', 'Yellow “Sweet Chilling” tank', 0.816],
  'top-5': ['Top 5', 'Black patterned square-neck tank', 0.52],
  'top-6': ['Top 6', 'Dark green Bonkers cropped tee', 1.19],
  'top-7': ['Top 7', 'Royal blue sleeveless polo bodysuit', 0.608],
  'top-8': ['Top 8', 'Maroon and black Bambi tee', 0.989],
  'top-12': ['Top 12', 'Dark brown lace-trim cami', 0.721],
  'top-13': ['Top 13', 'Cream textured high-neck top', 0.811],
  'top-14': ['Top 14', 'Blue gingham halter peplum top', 0.719],
  'top-15': ['Top 15', 'Dark brown long-sleeve top with open back', 0.727],
  'top-18': ['Top 18', 'Black halter top', 0.552],
  'top-19': ['Top 19', 'White halter top', 0.58],
  'top-20': ['Top 20', 'Black lace-cup cami', 0.867],
  'top-21': ['Top 21', 'Green cowl-neck halter top', 0.594],
  'bottom-2': ['Bottom 2', 'Light blue ripped denim shorts', 1.143],
  'bottom-4': ['Bottom 4', 'Black sports shorts with drawstring', 0.998],
  'bottom-5': ['Bottom 5', 'Navy and white check shorts', 1.03],
  'bottom-8': ['Bottom 8', 'Cream crochet tiered shorts', 0.945],
  'bottom-9': ['Bottom 9', 'Black track pants', 0.398],
  'bottom-11': ['Bottom 11', 'Light blue wide-leg joggers', 0.52],
  'bottom-13': ['Bottom 13', 'Red embroidered mini skirt', 1.046],
  'bottom-15': ['Bottom 15', 'Off-white wide-leg trousers', 0.522],
  'bottom-17': ['Bottom 17', 'Black polka dot pleated maxi skirt', 0.539],
  'bottom-18': ['Bottom 18', 'Black lace tiered maxi skirt', 0.548],
  'swimsuit-1': ['Swimsuit 1', 'Black ribbed halter tankini with skirted bottom', 0.5],
  'swimsuit-2': ['Swimsuit 2', 'Black and cream striped high-waist bikini', 0.512],
  'swimsuit-3': ['Swimsuit 3', 'Yellow and black check one-piece', 0.511],
  'swimsuit-4': ['Swimsuit 4', 'Blue lace bikini top with pale yellow lace-trim wrap', 0.598],
  'necklace-2': ['Necklace 2', 'Orange-pink chip bead necklace with pearls and crystal drops', 0.736],
  'necklace-3': ['Necklace 3', 'Gold chain with pearls and a large gold flower', 0.419],
  'necklace-4': ['Necklace 4', 'Fine gold chain with small black stones', 1.115],
  'earring-1': ['Earrings 1', 'Gold chunky link drops', 0.806],
  'earring-2': ['Earrings 2', 'Pearl hoops with gold ball', 1.056],
  'earring-6': ['Earrings 6', 'Thin gold hoops with one pearl', 1.852],
  'earring-7': ['Earrings 7', 'Large thin gold hoops', 1.046],
  'earring-10': ['Earrings 10', 'Gold dome studs', 0.85],
  'earring-12': ['Earrings 12', 'Silver multi-hoop earrings', 0.833],
  'bracelet-1': ['Bracelet 1', 'Gold chain bracelet with heart padlock and pearl', 0.888],
  'bracelet-3': ['Bracelet 3', 'Silver twisted crystal bracelet', 0.825],
  'bracelet-4': ['Bracelet 4', 'Wooden bangle with thin gold bangles', 1.075],
  'ring-4': ['Ring 4', 'Gold chain-link ring', 1.261],
  'ring-5': ['Ring 5', 'Gold swirl ring', 1.2],
  'ring-6': ['Ring 6', 'Gold teardrop dome ring', 0.977],
  'ring-7': ['Ring 7', 'Wide gold textured ring', 0.993],
  'ring-10': ['Ring 10', 'Silver ring with coloured stones', 0.917],
  'footwear-1': ['Footwear 1', 'Silver Nike trainers', 0.924],
  'footwear-2': ['Footwear 2', 'Dark green and cream Puma slides', 0.861],
  'footwear-3': ['Footwear 3', 'Beige woven flip-flops', 0.766],
  'footwear-4': ['Footwear 4', 'Beige ballet flats with rope trim', 0.666],
  'footwear-5': ['Footwear 5', 'Navy embellished mules with clear heel', 0.691],
  'bag-1': ['Bag 1', 'Cream shoulder bag with chain detail', 0.652],
  'bag-2': ['Bag 2', 'Michael Kors monogram crossbody with tan trim', 1.241],
};

function getCategory(id: string): PieceMeta['category'] {
  if (id.startsWith('footwear-')) return 'footwear';
  if (id.startsWith('bag-')) return 'bags';
  if (
    id.startsWith('earring-') ||
    id.startsWith('necklace-') ||
    id.startsWith('bracelet-') ||
    id.startsWith('ring-')
  ) {
    return 'jewellery';
  }
  return 'clothes';
}

export const PIECES: Record<string, PieceMeta> = Object.fromEntries(
  Object.entries(RAW_ITEMS).map(([id, [label, description, aspectRatio]]) => {
    const rawName = RAW_NAMES[id]?.[0] ?? label;
    const rawPrompt = RAW_NAMES[id]?.[1] ?? rawName.toLowerCase();
    return [
      id,
      {
        id,
        label,
        description,
        name: rawName,
        promptName: rawPrompt,
        aspectRatio,
        category: getCategory(id),
      },
    ];
  })
);

export const PIECE_ORDER = Object.keys(RAW_ITEMS);

export const DAYS: DayInfo[] = [
  { day: 1, date: '30 Dec', place: 'Pune to Weligama', plan: 'Two flights, late arrival' },
  { day: 2, date: '31 Dec', place: 'Weligama', plan: 'Surf, coffee, New Year’s Eve at Kai' },
  { day: 3, date: '1 Jan', place: 'Weligama', plan: 'Slow morning, The Cliff, Secret Pearl' },
  { day: 4, date: '2 Jan', place: 'Weligama to Mirissa', plan: 'Brunch, Hiriketiya beach, Dots Bay House' },
  { day: 5, date: '3 Jan', place: 'Polhena and Ahangama', plan: 'Turtle swim, lunch over the water, party' },
  { day: 6, date: '4 Jan', place: 'Mirissa', plan: 'Whale boat, Coconut Tree Hill, lantern dinner' },
  { day: 7, date: '5 Jan', place: 'Mirissa to Galle', plan: 'Brunch, private pool, Fort sunset' },
  { day: 8, date: '6 Jan', place: 'Galle Fort', plan: 'Fort walk, Clippenburg, bars' },
  {
    day: 9,
    date: '7 Jan',
    place: 'Unawatuna to Koggala',
    plan: 'Peace Pagoda, Jungle Beach, rope swing',
    dressRule: 'Pagoda: cover shoulders and knees.',
  },
  { day: 10, date: '8 Jan', place: 'Galle to Colombo', plan: 'Sea train, rooftop, club' },
  {
    day: 11,
    date: '9 Jan',
    place: 'Colombo',
    plan: 'Red Mosque, Pettah, Gangaramaya',
    dressRule: 'Mosque: full sleeves, full length, headscarf. The scarf isn’t in her photos, so buy a plain one.',
  },
  { day: 12, date: '9 to 10 Jan', place: 'Colombo to Pune', plan: 'Night flight home' },
];

type RawLookArgs = [
  d: number,
  v: string,
  c: string[],
  j: string[],
  f: number,
  b: number,
  tip: string,
  s: string,
  o?: { swim?: boolean; hero?: boolean; under?: string; scarf?: boolean }
];

const RAW_LOOKS: RawLookArgs[] = [
  [1, 'Airport', ['top-8', 'bottom-9'], ['earring-10', 'ring-7'], 1, 2, 'Track pants low, tee untucked.', 'standing with a carry-on in a clean modern terminal, soft window light'],
  [2, 'Surf, then coffee', ['swimsuit-1', 'bottom-5'], ['earring-10'], 2, 2, 'Boxers open at the waistband over the tankini. Jewellery on after the sea.', '', { swim: true }],
  [2, 'New Year’s Eve, silver', ['dress-1'], ['earring-12', 'bracelet-3', 'ring-10'], 5, 1, 'Carry flip-flops for the sand.', 'outdoor beach party at night, direct flash, blurred string lights', { hero: true }],
  [2, 'New Year’s Eve, all black', ['top-20', 'bottom-18'], ['necklace-3', 'necklace-4', 'bracelet-4'], 3, 1, 'Layer both chains, skip earrings.', 'dark beach at night, direct flash, wind in the skirt'],
  [3, 'Slow morning', ['top-19', 'bottom-2'], ['necklace-2', 'ring-5'], 3, 2, 'Halter half-tucked, hair undone.', 'sunlit rooftop café, plaster wall, morning shadows'],
  [3, 'Cliff sunset', ['dress-7'], ['earring-1', 'ring-6', 'ring-5'], 3, 1, 'Stack both rings on one hand. No necklace.', 'grassy cliff above the sea at golden hour, backlit fabric', { hero: true }],
  [3, 'Jungle party', ['top-12', 'bottom-9'], ['necklace-4', 'earring-7', 'ring-7'], 1, 2, 'Cami loose, trousers slung low.', 'lush jungle clearing at night, direct flash'],
  [4, 'Moving day', ['top-4', 'bottom-11'], ['earring-10', 'ring-4'], 1, 2, 'Joggers rolled once at the waist.', 'quiet palm-lined road, midday sun'],
  [4, 'Hiriketiya swim', ['swimsuit-2', 'bottom-15'], ['earring-7', 'bracelet-4'], 3, 2, 'Trousers low enough to show the stripe. Hoops off to swim.', '', { swim: true, hero: true }],
  [4, 'Beach bar', ['top-18', 'bottom-13'], ['earring-1', 'ring-7'], 3, 2, 'Plain top, loud skirt, nothing else.', 'wooden beach bar at night, warm bulbs, direct flash'],
  [5, 'Turtle swim', ['swimsuit-3', 'bottom-2'], ['ring-4'], 2, 2, 'Shorts unbuttoned over the one-piece.', '', { swim: true }],
  [5, 'Lunch over the water', ['coord-2'], ['necklace-4', 'earring-7', 'ring-5'], 3, 1, 'Leave the front ties long.', 'wooden deck over turquoise water, bright midday sun', { hero: true }],
  [5, 'Sunset to party', ['top-15', 'bottom-8'], ['earring-10', 'bracelet-4', 'ring-6'], 3, 2, 'Hair up. The open back is the look.', 'beach at dusk, looking back over the shoulder, soft pink sky'],
  [6, 'Whale boat', ['top-2', 'bottom-4'], ['earring-10'], 1, 2, 'Low braid, phone zipped away.', 'on the deck of a boat, open blue sea, hard sunlight'],
  [6, 'Coconut Tree Hill', ['top-14', 'bottom-15'], ['earring-2', 'ring-7'], 1, 2, 'Gingham loose over trousers, not tucked.', 'grassy hill with tall palms and sea behind, late morning'],
  [6, 'Lantern dinner', ['dress-5'], ['earring-10', 'bracelet-1', 'ring-4'], 3, 1, 'Clean gold only, so the pink stays cool.', 'garden restaurant at night, paper lanterns, warm light', { hero: true }],
  [7, 'Brunch and drive', ['top-13', 'bottom-5'], ['earring-2', 'ring-5', 'ring-7'], 4, 1, 'Sleek low bun, boxer waistband showing.', 'shaded garden café, dappled light'],
  [7, 'Private pool', ['swimsuit-4'], ['necklace-4', 'earring-6'], 3, 0, 'Wrap tied low on one hip. Pack a bikini bottom.', '', { swim: true }],
  [7, 'Fort sunset', ['coord-1'], ['earring-1', 'bracelet-1', 'ring-6'], 4, 1, 'Hair back, one shoulder clear.', 'old stone wall above the sea at sunset', { hero: true }],
  [8, 'Fort walk', ['top-5', 'bottom-17'], ['necklace-4', 'necklace-3', 'earring-10'], 4, 1, 'Tank tucked, both chains in the square neck.', 'narrow street of pale old houses, strong shadow and sun', { hero: true }],
  [8, 'Garden drinks and bars', ['dress-4'], ['earring-7', 'ring-4', 'ring-7'], 4, 1, 'Flats, not heels. It keeps the corset easy.', 'leafy courtyard garden at dusk, candlelight'],
  [9, 'Pagoda, then beach', ['coord-3'], ['earring-10', 'ring-4'], 3, 2, 'Striped bikini underneath. Pin the neckline up so shoulders stay covered.', 'white stone steps, tropical trees, bright morning', { under: 'swimsuit-2' }],
  [9, 'Rope swing to sunset', ['dress-6'], ['necklace-3', 'bracelet-4'], 3, 1, 'Skin-tone shorts underneath. Hold the hem on the swing.', 'empty palm beach in late sun, dress moving in the wind', { hero: true }],
  [10, 'Sea train', ['top-7', 'bottom-15'], ['earring-12', 'ring-10'], 1, 2, 'Collar open, trousers pooling on the trainers.', 'beside a vintage train window, blurred sea outside, morning light', { hero: true }],
  [10, 'Rooftop to club, red', ['dress-2'], ['earring-1', 'ring-6', 'ring-7'], 5, 1, 'Slick hair, bare neck, big gold.', 'city rooftop at blue hour, direct flash'],
  [10, 'Rooftop to club, green', ['top-21', 'bottom-18'], ['earring-7', 'bracelet-1'], 5, 1, 'Let the cowl drape. No necklace.', 'city rooftop bar at night, moody light, direct flash'],
  [11, 'Mosque, market, temple', ['top-15', 'bottom-17'], ['earring-10', 'ring-7'], 4, 2, 'Wear the black tank underneath. This top has an open back.', 'shaded arcade with white columns, soft midday light', { under: 'top-5', scarf: true, hero: true }],
  [12, 'Flight home', ['top-6', 'bottom-9'], ['earring-7', 'necklace-4'], 1, 2, 'Her reference outfit. It already works.', 'modern terminal at night, cool light, candid'],
];

export const LOOKS: Look[] = RAW_LOOKS.map(([d, v, c, j, f, b, tip, s, o], idx) => ({
  n: idx + 1,
  d,
  v,
  c,
  j,
  f: `footwear-${f}`,
  b: b ? `bag-${b}` : null,
  tip,
  s,
  ...o,
}));

export const HERO_LOOK_NUMBERS = [6, 20, 19, 24];

export const BOARD_BG_LIGHT = ['#e8e7e2', '#cfdbe3', '#ecdf9c', '#e6cfc8'];
export const BOARD_BG_DARK = ['#252522', '#202b32', '#312c1c', '#302421'];

export function padLook(n: number): string {
  return String(n).padStart(2, '0');
}

export function getLookPieces(look: Look): string[] {
  return [...look.c, look.under, ...look.j, look.f, look.b].filter((x): x is string => Boolean(x));
}

function formatList(items: string[]): string {
  if (items.length < 2) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export function buildPrompt(look: Look): string {
  const outfits = look.c.map((id) => PIECES[id].promptName).join(', with ');
  const accessories = [
    ...look.j.map((id) => PIECES[id].promptName),
    PIECES[look.f].promptName,
    look.b ? PIECES[look.b].promptName : null,
  ].filter((x): x is string => Boolean(x));

  if (look.swim) {
    return `Overhead editorial flat lay, clothes only, no person: ${outfits}, ${formatList(accessories)}. Relaxed, slightly undone arrangement on pale sand-coloured linen, hard sunlight, crisp shadows. True fabric texture. 4:5.`;
  }

  return `Use my two reference photos. Photorealistic full-body fashion photo of the same young adult Indian woman. Keep her exact face, skin tone, long dark hair, height, build and proportions. Do not slim, lighten or retouch her. Outfit: ${outfits}${
    look.scarf ? ', black tank visible underneath at the back, plain black headscarf covering her hair' : ''
  }. Accessories: ${formatList(accessories)}. Setting: ${look.s}. Candid pose, relaxed Gen-Z editorial styling, 35mm film look, natural skin texture. 4:5.`;
}

function baseWidth(id: string): number {
  if (/^dress-[67]|^bottom-(9|11|15|17|18)$/.test(id)) return 38;
  if (/^coord|^swim/.test(id)) return 42;
  if (/^bottom/.test(id)) return 46;
  if (/^dress-4/.test(id)) return 54;
  if (/^dress/.test(id)) return 46;
  return 45;
}

/**
 * Computes exact percentage coordinates for a 4:5 mood board (100 x 125 units)
 * preserving the layered editorial composition from the original lookbook.
 */
export function computeBoardLayout(look: Look): BoardPlacement[] {
  const placements: BoardPlacement[] = [];
  const at = (id: string, x: number, y: number, w: number, h: number, z: number) => {
    placements.push({
      id,
      x,
      y: y / 1.25,
      w,
      h: h / 1.25,
      z,
    });
  };

  const clothes = look.c.map((id) => {
    let w = baseWidth(id);
    if (/^swim/.test(id) && look.c[1]) w = 36;
    return { id, w, h: w / PIECES[id].aspectRatio };
  });

  const first = look.c[0];
  const tuck = /^top-[57]$/.test(first);
  const overlap = !clothes[1]
    ? 0
    : /^top-(7|15)$/.test(first)
    ? clothes[0].h * 0.3
    : first === 'swimsuit-1'
    ? clothes[0].h * 0.42
    : first === 'swimsuit-3'
    ? clothes[0].h * 0.36
    : first === 'swimsuit-2'
    ? clothes[0].h * 0.3
    : first === 'top-5'
    ? clothes[0].h * 0.2
    : 4;

  const totalH = clothes.reduce((sum, item) => sum + item.h, 0) - overlap;
  const scale = Math.min(1.15, 113 / totalH, 52 / Math.max(...clothes.map((c) => c.w)));
  let y = (125 - totalH * scale) / 2;
  const bottomOnTop = tuck || /^swim/.test(first);

  clothes.forEach((item, i) => {
    at(
      item.id,
      31 - (item.w * scale) / 2,
      y,
      item.w * scale,
      item.h * scale,
      bottomOnTop ? i + 1 : 3 - i
    );
    y += (item.h - overlap) * scale;
  });

  const X = 60;
  const R = 36;
  const fit = (id: string, x: number, fy: number, w: number, h: number) => {
    const ratio = PIECES[id].aspectRatio;
    const s = Math.min(w, h * ratio);
    at(id, x + (w - s) / 2, fy + (h - s / ratio) / 2, s, s / ratio, 4);
  };

  let t = 8;
  const footwearH = 25;
  const bagH = look.b ? 27 : 0;

  if (look.under) {
    fit(look.under, X + 4, t, 28, 26);
    t += 29;
  }

  const room = 117 - t - footwearH - bagH - (look.b ? 8 : 4);
  const necklaces = look.j.filter((id) => id.startsWith('necklace-'));
  const others = look.j.filter((id) => !id.startsWith('necklace-'));
  const maxSize: Record<string, number> = { e: 17, b: 17, r: 9 };

  const placeColumn = (ids: string[], x: number, w: number) => {
    if (!ids.length) return;
    const cell = room / ids.length;
    ids.forEach((id, i) => {
      const s = Math.min(maxSize[id[0]] ?? 14, w, cell - 2);
      fit(id, x + (w - s) / 2, t + cell * i + (cell - s) / 2, s, s);
    });
  };

  if (necklaces.length) {
    const nw = necklaces.length > 1 || others.length ? 18 : 26;
    necklaces.forEach((id, i) =>
      fit(id, X + i * 18, t, nw, necklaces.length > 1 ? room * 0.6 : Math.min(room, 42))
    );
    if (necklaces.length > 1) {
      others.forEach((id, i) => {
        const s = Math.min(maxSize[id[0]] ?? 14, room * 0.36);
        fit(
          id,
          X + (R / others.length) * i + (R / others.length - s) / 2,
          t + room * 0.64,
          s,
          s
        );
      });
    } else if (others.length) {
      placeColumn(others, X + 19, 17);
    }
  } else if (look.j.length > 2) {
    placeColumn(others.slice(0, 1), X, 18);
    placeColumn(others.slice(1), X + 19, 17);
  } else {
    placeColumn(others, X + 4, 28);
  }

  t += room + 4;
  if (look.b) {
    fit(look.b, X + 2, t, 32, bagH);
    t += bagH + 4;
  }
  fit(look.f, X + 2, t, 32, footwearH);

  return placements;
}

export const GAPS: { item: string; note: string }[] = [
  { item: 'Plain black or brown headscarf', note: 'Required for the Red Mosque (9 Jan)' },
  { item: 'Slim black sunglasses', note: 'Everyday sun protection' },
  { item: 'Black cap or straw hat', note: 'For the whale boat & midday sun' },
  { item: 'Big canvas tote', note: 'For beach days & pool transfers' },
  { item: 'Plain bikini bottom', note: 'To pair with Swimsuit 4 (Look 18)' },
  { item: 'Stick-on bra', note: 'For halters and the open-back brown top' },
];
