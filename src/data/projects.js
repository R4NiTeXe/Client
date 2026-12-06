/**
 * Project / gallery manifest.
 *
 * STATUS: READY — populated with studio-polished real photographs
 * from the AtoZ Engraving workshop.
 *
 * Ordering:
 * - The 3 featured `(.)` items appear first at the top (`featured: true`).
 * - Remaining items follow, organized cleanly by craft category with
 *   corrected, standardized names derived from the supplied filenames.
 */

export const cloudinaryFolder = 'atoz-engraving'

export const projectsStatus = 'ready' // pending-assets | ready

export const galleryCategories = [
  'All',
  'Thappa & Coin Dies',
  'Dies & Masters',
  'Punches & Blocks',
  'Nameplates & Signage',
]

export const projects = [
  // --- TOP 3 FEATURED (marked with `(.)` in source folder) ---
  {
    id: 'copper-master-electrodes',
    featured: true,
    src: '/gallery/01-copper-master-electrodes.jpg',
    title: 'Copper Master',
    subtitle: 'Twin Letter Electrodes',
    category: 'Dies & Masters',
    description:
      'Pair of precision CNC-machined solid copper master dies featuring deeply recessed letter forms and oval cavities.',
    alt: 'Two machined solid copper master die electrodes side by side on a neutral grey surface',
    width: 1440,
    height: 1080,
  },
  {
    id: 'laser-marking-safety-plate',
    featured: true,
    src: '/gallery/02-laser-marking-safety-plate.jpg',
    title: 'Laser Marking',
    subtitle: '440V Industrial Safety Plate',
    category: 'Nameplates & Signage',
    description:
      'High-contrast bilingual English and Bengali industrial hazard plate reading "No Cable Alley — Danger 440 Volts" with crisp symbol marking.',
    alt: 'Red and black laser-marked 440 Volts danger safety signage plate in English and Bengali',
    width: 1440,
    height: 1080,
  },
  {
    id: 'thappa-relief-die-set',
    featured: true,
    src: '/gallery/03-thappa-relief-die-set.jpg',
    title: 'Thappa',
    subtitle: '7-Piece Deity Relief Set',
    category: 'Thappa & Coin Dies',
    description:
      'Graduated set of seven circular steel thappa dies carved with intricate traditional Laxmi-Ganesh and ornamental motifs.',
    alt: 'Seven circular steel thappa embossing dies in varied sizes with intricate relief carvings',
    width: 1440,
    height: 1080,
  },

  // --- ORGANIZED WORKSHOP COLLECTION ---
  {
    id: 'copper-master-flaro',
    featured: false,
    src: '/gallery/04-copper-master-flaro.jpg',
    title: 'Copper Master',
    subtitle: 'Branded Die Block',
    category: 'Dies & Masters',
    description:
      'Chamfered solid copper master electrode engraved with crisp raised-edge brand lettering and registration marks.',
    alt: 'Chamfered solid copper master die block engraved with FLARO TM and PL SUPREME lettering',
    width: 1440,
    height: 1080,
  },
  {
    id: 'bottom-core-mould',
    featured: false,
    src: '/gallery/05-bottom-core-mould.jpg',
    title: 'Bottom Core',
    subtitle: 'Container Base Mould Core',
    category: 'Dies & Masters',
    description:
      'Circular brushed steel mould core engraved with mirrored container-base specifications, capacity markings, and food-safe symbols.',
    alt: 'Circular steel bottom mould core with mirrored PP recycling, 500ML, micro, freeze, and food-safe engravings',
    width: 1440,
    height: 1080,
  },
  {
    id: 'male-female-punch-pair',
    featured: false,
    src: '/gallery/06-male-female-punch-pair.jpg',
    title: 'Male-Female Punch',
    subtitle: 'Matched Embossing Die Pair',
    category: 'Punches & Blocks',
    description:
      'Matched hardened steel male and female embossing die blocks machined with mirrored and forward-reading script lettering.',
    alt: 'Matched pair of steel male and female embossing punch blocks engraved with Home Decor script lettering',
    width: 1440,
    height: 1080,
  },
  {
    id: 'numbering-nameplate-set',
    featured: false,
    src: '/gallery/07-numbering-nameplate-set.jpg',
    title: 'Numbering Nameplate',
    subtitle: 'Sequential Serial Plates',
    category: 'Nameplates & Signage',
    description:
      'Five sequential brushed metal identification plates engraved with uniform serial numbering from 3275 through 3279.',
    alt: 'Five dark brushed metal identification plates engraved with sequential serial numbers',
    width: 1440,
    height: 1080,
  },
  {
    id: 'custom-marking-punch',
    featured: false,
    src: '/gallery/08-custom-marking-punch.jpg',
    title: 'Punch',
    subtitle: 'Custom Steel Marking Block',
    category: 'Punches & Blocks',
    description:
      'Chamfered steel stamping punch block machined with raised reverse-cut alphanumeric characters for crisp metal impressions.',
    alt: 'Machined steel marking punch block with raised reverse-cut alphanumeric characters',
    width: 1440,
    height: 1080,
  },
  {
    id: 'number-punch-set',
    featured: false,
    src: '/gallery/09-number-punch-set.jpg',
    title: 'Number Punch',
    subtitle: 'Hardened Character Punch Set',
    category: 'Punches & Blocks',
    description:
      'Precision-ground modular steel number and letter punch blocks arranged in matched sets for manual or fixture stamping.',
    alt: 'Two rows of hardened steel number and letter stamping punch blocks',
    width: 1440,
    height: 1080,
  },
  {
    id: 'shop-die-block',
    featured: false,
    src: '/gallery/10-shop-die-block.jpg',
    title: 'Shop Die Block',
    subtitle: 'Custom Relief Stamping Block',
    category: 'Punches & Blocks',
    description:
      'Heavy-duty metallic stamping block featuring a raised walking-tiger emblem and reverse-cut block lettering.',
    alt: 'Square metallic stamping die block with raised tiger emblem and reverse-cut TIGER lettering',
    width: 1440,
    height: 1080,
  },
  {
    id: 'thappa-die-relief',
    featured: false,
    src: '/gallery/11-thappa-die-relief.jpg',
    title: 'Thappa Die',
    subtitle: 'Temple Arch Relief Die',
    category: 'Thappa & Coin Dies',
    description:
      'Circular steel embossing die featuring finely sculpted figures beneath an ornamental temple arch flanked by carved pillars.',
    alt: 'Circular steel thappa embossing die with detailed traditional three-figure temple arch relief',
    width: 1440,
    height: 1080,
  },
  {
    id: 'laxmi-ganesh-coin-die-punch',
    featured: false,
    src: '/gallery/12-laxmi-ganesh-coin-die-punch.jpg',
    title: 'Laxmi-Ganesh Coin Stamping Die Punch',
    subtitle: 'Rectangular Coin Relief Die',
    category: 'Thappa & Coin Dies',
    description:
      'Round steel die body machined with a raised rectangular coin face depicting Laxmi-Ganesh, beaded border, and corner motifs.',
    alt: 'Circular steel stamping die with raised rectangular Laxmi-Ganesh coin relief and beaded border',
    width: 1440,
    height: 1080,
  },
  {
    id: 'thappa-coin-die-set',
    featured: false,
    src: '/gallery/13-thappa-coin-die-set.jpg',
    title: 'Thappa',
    subtitle: '14-Piece Coin Die Collection',
    category: 'Thappa & Coin Dies',
    description:
      'Production batch of fourteen cylindrical steel coin-stamping dies in graduated diameters with crisp centre deity reliefs.',
    alt: 'Fourteen cylindrical steel coin stamping thappa dies arranged in graduated sizes',
    width: 1440,
    height: 1080,
  },
  {
    id: 'thappa-twin-dies',
    featured: false,
    src: '/gallery/14-thappa-twin-dies.jpg',
    title: 'Thappa',
    subtitle: 'Twin Figure Relief Dies',
    category: 'Thappa & Coin Dies',
    description:
      'Matched pair of circular steel thappa dies sculpted with traditional figurative relief work and concentric toolpath finish.',
    alt: 'Matched pair of circular steel thappa embossing dies with traditional figure relief',
    width: 1440,
    height: 1080,
  },
]
