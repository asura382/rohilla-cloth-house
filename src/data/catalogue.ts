import type { CategorySlug, Collection } from './types'

export const collections: Collection[] = [
  {
    slug: 'women',
    name: 'Women',
    label: "Women's Collection",
    tagline: 'Quiet silhouettes, considered detail.',
    description:
      'Dresses, sarees and light layers chosen for line and drape — pieces that move from an everyday morning to an evening out without missing a beat.',
    intro:
      'A considered wardrobe of Indian silhouettes — anarkalis, sarees, gowns and easy separates. Each piece is chosen for the way it falls, the weight of its cloth and how it feels to wear through a long day.',
    image: '/images/tile-women.jpg',
    imageAlt: 'Model in an ivory and blush embroidered angrakha set against a warm studio backdrop',
    looks: [
      {
        id: 'noor-angrakha',
        name: 'Noor Angrakha Set',
        fabric: 'Cotton silk, tonal embroidery',
        note: 'A fluid marigold angrakha with a fine embroidered neckline and a softly gathered hem.',
        image: '/images/looks/look-noor.jpg',
        alt: 'Woman in a marigold angrakha set against a warm studio backdrop',
      },
      {
        id: 'peacock-anarkali',
        name: 'Peacock Anarkali',
        fabric: 'Georgette, gold zari embroidery',
        note: 'A deep teal anarkali with a sheer embroidered dupatta, photographed in a heritage courtyard.',
        image: '/images/edit-women.jpg',
        alt: 'Woman in a teal and gold anarkali walking through a sunlit courtyard',
      },
      {
        id: 'indigo-chanderi',
        name: 'Indigo Chanderi Saree',
        fabric: 'Chanderi cotton-silk',
        note: 'An airy indigo saree with the faint sheen only chanderi has, edged in a fine woven border.',
        image: '/images/looks/look-indigo.jpg',
        alt: 'Woman in an indigo chanderi saree beneath a sandstone archway',
      },
      {
        id: 'emerald-drape',
        name: 'Emerald Drape Gown',
        fabric: 'Georgette, layered drape',
        note: 'Deep green georgette, gathered into a soft swirl at the hem.',
        image: '/images/looks/look-emerald.jpg',
        alt: 'Woman in an emerald georgette gown against a warm studio backdrop',
      },
      {
        id: 'cloud-poncho',
        name: 'Cloud Knit Poncho',
        fabric: 'Wool blend knit',
        note: 'Cloud-soft cream knit with a generous, wrapped line and a deeply textured surface.',
        image: '/images/looks/look-poncho.jpg',
        alt: 'Woman in a cream knit poncho and ivory trousers',
      },
      {
        id: 'sage-trouser',
        name: 'Sage Pleat Trouser',
        fabric: 'Crepe, pleated front',
        note: 'A high-waist trouser in soft sage with a clean pleated front and a tapered ankle.',
        image: '/images/looks/look-sage.jpg',
        alt: 'Woman in sage pleated trousers and an ivory silk blouse',
      },
    ],
  },
  {
    slug: 'men',
    name: 'Men',
    label: "Men's Collection",
    tagline: 'Relaxed tailoring, clean finishes.',
    description:
      'Kurtas, bandhgalas and shirting with an unhurried fit — pieces that feel as good on a working day as they do at a celebration.',
    intro:
      'Easy Indian tailoring for the men in the family — textured kurtas, structured bandhgalas and clean shirting. Cut relaxed, finished simply and chosen to sit well through the day.',
    image: '/images/tile-men.jpg',
    imageAlt: 'Man in an ivory kurta and olive bandhgala against a warm parchment backdrop',
    looks: [
      {
        id: 'meher-kurta',
        name: 'Meher Sand Kurta',
        fabric: 'Cotton, all-over tonal embroidery',
        note: 'A warm sand kurta with a clean band collar, cut generously so it hangs straight.',
        image: '/images/looks/look-meher.jpg',
        alt: 'Man in a sand embroidered kurta against a warm studio backdrop',
      },
      {
        id: 'olive-bandhgala',
        name: 'Olive Bandhgala Set',
        fabric: 'Wool-blend bandhgala, silk kurta',
        note: 'A deep olive bandhgala over an ivory textured kurta — evening dressing without fuss.',
        image: '/images/edit-men.jpg',
        alt: 'Man in an olive bandhgala and ivory kurta by a sandstone colonnade',
      },
      {
        id: 'ivory-poplin',
        name: 'Ivory Poplin Shirt',
        fabric: 'Cotton poplin',
        note: 'Crisp, weighty poplin with a clean collar and a straight body.',
        image: '/images/looks/look-poplin.jpg',
        alt: 'Man in an ivory poplin shirt and charcoal trousers',
      },
      {
        id: 'dune-crewneck',
        name: 'Dune Knit Crewneck',
        fabric: 'Cotton-merino knit',
        note: 'An honest crewneck in warm dune, substantial and soft in the hand.',
        image: '/images/looks/look-dune.jpg',
        alt: 'Man in a dune knit crewneck against a warm studio backdrop',
      },
    ],
  },
  {
    slug: 'ethnic',
    name: 'Ethnic',
    label: 'Ethnic Collection',
    tagline: 'Festive, without the fuss.',
    description:
      'Sarees, lehengas and occasion pieces in silk, georgette and block-printed cotton — traditional gestures in modern proportions.',
    intro:
      'The pieces made for celebrations — rich silks, fine zari and jewel-toned drapes. Traditional craft, kept contemporary in line and colour, for weddings, festivals and the evenings in between.',
    image: '/images/tile-ethnic.jpg',
    imageAlt: 'Woman in a magenta and gold Kanjeevaram saree at a temple courtyard',
    looks: [
      {
        id: 'rani-saree',
        name: 'Rani Silk Saree',
        fabric: 'Silk blend, woven zari border',
        note: 'A rose and gold silk saree with a woven zari border — heirloom in feeling, light in weight.',
        image: '/images/looks/look-rani.jpg',
        alt: 'Woman in a rose silk saree with a gold zari border in a courtyard',
      },
      {
        id: 'emerald-lehenga',
        name: 'Emerald Bridal Lehenga',
        fabric: 'Silk, antique-gold embroidery',
        note: 'Deep emerald silk with intricate gold work, photographed in a lamplit haveli archway.',
        image: '/images/campaign-festive.jpg',
        alt: 'Woman in an emerald and gold lehenga inside a dark heritage archway',
      },
      {
        id: 'neelambari-saree',
        name: 'Neelambari Zari Saree',
        fabric: 'Soft silk, gold zari',
        note: 'Midnight navy crossed with a fine gold border, holding its own in low light.',
        image: '/images/looks/look-neelambari.jpg',
        alt: 'Woman in a navy and gold zari saree in a lamplit haveli',
      },
      {
        id: 'crimson-banarasi',
        name: 'Crimson Banarasi Saree',
        fabric: 'Silk, woven gold zari',
        note: 'A deep crimson drape with a broad antique-gold border, styled in the studio.',
        image: '/images/hero.jpg',
        alt: 'Woman in a crimson silk saree with a gold zari border',
      },
      {
        id: 'crimson-block-print',
        name: 'Crimson Block-Print Drape',
        fabric: 'Hand-block print on cotton',
        note: 'A deep crimson block print finished with a fine metallic edge.',
        image: '/images/looks/look-block-drape.jpg',
        alt: 'Woman in a crimson block-print drape beneath a garden arch',
      },
    ],
  },
  {
    slug: 'fabrics',
    name: 'Fabrics',
    label: 'Fabrics & Yardage',
    tagline: 'The cloth room, open to you.',
    description:
      'Block prints, airy weaves and everyday essentials sold by the metre — plus a few pieces to carry them home in.',
    intro:
      'A cloth counter within the showroom — printed cottons, fine weaves and rich silks in lengths and yardage. Come in to feel the fall, compare the colours and choose the cloth for what you have in mind.',
    image: '/images/fabrics-cover.jpg',
    imageAlt: 'Folded silk and block-printed fabrics in crimson, emerald and indigo',
    looks: [
      {
        id: 'zari-detail',
        name: 'Zari on Crimson',
        fabric: 'Woven zari, sequin embroidery',
        note: 'A close study of raised gold thread and sequins on deep crimson silk.',
        image: '/images/fabric-detail.jpg',
        alt: 'Macro detail of gold zari embroidery on crimson silk',
      },
      {
        id: 'print-counter',
        name: 'Block-Print Counter',
        fabric: 'Printed cotton yardage',
        note: 'Printed cottons in warm paisley tones, chosen by hand at the counter.',
        image: '/images/fabric-counter.jpg',
        alt: 'Hands lifting a block-printed cotton from a rail at the cloth counter',
      },
      {
        id: 'crimson-print',
        name: 'Crimson Block Print',
        fabric: 'Hand-block cotton',
        note: 'A deep crimson print with a fine metallic edge — for a kurta or a set of cushions.',
        image: '/images/fabric-crimson-print.jpg',
        alt: 'Close detail of a crimson block print with a fine metallic edge',
      },
      {
        id: 'indigo-weave',
        name: 'Indigo Chanderi',
        fabric: 'Cotton-silk chanderi',
        note: 'An airy indigo weave with a soft sheen and a fine woven border.',
        image: '/images/fabric-indigo-weave.jpg',
        alt: 'Close detail of an indigo chanderi weave and gold border',
      },
    ],
  },
]

export const getCollection = (slug: string | undefined) =>
  collections.find((collection) => collection.slug === slug)

export const collectionSlugs: CategorySlug[] = collections.map((collection) => collection.slug)

export const otherCollections = (slug: CategorySlug) =>
  collections.filter((collection) => collection.slug !== slug)
