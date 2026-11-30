// The eight plant category landing pages (/plants/<slug>/). Plain data only: the build imports this file for each
// page's head, sitemap entry, static HTML and structured data, and src/pages/CategoryPage.jsx renders it.
//
// Only the copy that is unique to each landing page lives here (title, description, H1, intro, FAQs, links).
// The plants themselves come from plantCatalogue.json (same slug), and the light / care / size facts and care
// tips from categoryDetails.js (same title), so a change to the catalogue shows on these pages too.
// Rule for the copy: nothing that the nursery has not stated. No prices, stock levels, sizes or species
// identities beyond the catalogue, and every answer points the visitor to the nursery to confirm availability.

export const CATEGORY_PAGES = [
  {
    slug: 'indoor-plants',
    title: 'Indoor Plants for Homes & Offices | SABSN Nursery',
    description: 'Indoor plants from SABSN: peace lily, ZZ plant, golden pothos, rubber plant, monstera, fiddle leaf fig and peperomia. Enquire in Kadiyam or Visakhapatnam.',
    h1: 'Indoor Plants',
    h1Sub: 'for homes, offices and shaded corners',
    lede: 'Foliage plants that cope with indoor light, fans and air conditioning, potted and ready to place in a living room, bedroom, reception or office.',
    related: ['ornamental-topiary-plants', 'flowering-plants', 'ground-cover-landscape-plants'],
    faqs: [
      { q: 'Which indoor plants does SABSN list?', a: 'The SABSN catalogue lists indoor plants such as Peace Lily, ZZ Plant, Golden Pothos, Rubber Plant, Monstera Deliciosa, Fiddle Leaf Fig, Alocasia and Peperomia. Contact the nursery to confirm which varieties and sizes are available now.' },
      { q: 'How much light do indoor plants need?', a: 'Most of these indoor varieties grow in low to bright indirect light. Water only when the top inch of soil is dry, and turn the pot every few weeks so the plant grows evenly.' },
      { q: 'Can I order indoor plants in bulk for an office?', a: 'Yes. SABSN accepts bulk plant orders. Share the plant names, sizes and quantity with the nursery to check availability and pricing.' },
    ],
  },
  {
    slug: 'outdoor-plants',
    title: 'Outdoor Plants & Palms for Gardens | SABSN Nursery',
    description: 'Outdoor plants and palms from SABSN: royal, foxtail, Bismarck and date palms, traveller palm, bottle brush, temple tree and bamboo for gardens and entrances.',
    h1: 'Outdoor Plants',
    h1Sub: 'palms, shrubs and bamboo for open-air spaces',
    lede: 'Palms, flowering shrubs and bamboo raised in the open at the nursery, so they are already used to sun, rain and wind when they reach a garden, terrace or entrance.',
    related: ['avenue-shade-trees', 'flowering-plants', 'ground-cover-landscape-plants'],
    faqs: [
      { q: 'Which palms are in the SABSN outdoor catalogue?', a: 'The outdoor catalogue lists Royal Palm, Foxtail Palm, Washingtonia Palm, Date Palm, Bismarck (Dismarkia) Palm, Red Wax Palm, Triangular Palm and Traveller Palm, along with bottle brush, temple tree and bamboo. Confirm current availability and sizes with the nursery.' },
      { q: 'How should I settle a new outdoor plant?', a: 'Give a new plant about a week of part shade before full sun, water deeply in the morning during hot months, and feed with compost every six to eight weeks in the growing season.' },
      { q: 'Does SABSN supply outdoor plants for landscaping projects?', a: 'Yes. SABSN supplies plants for residential and commercial landscaping, accepts bulk orders and offers plant delivery. Contact the nursery with your plant list and site location.' },
    ],
  },
  {
    slug: 'flowering-plants',
    title: 'Flowering Plants: Bougainvillea, Hibiscus & More | SABSN',
    description: 'Flowering plants from SABSN: bougainvillea in white, pink, red, orange and yellow, hibiscus, ixora, temple tree, zephyr lily, bauhinia and caesalpinia.',
    h1: 'Flowering Plants',
    h1Sub: 'colour and fragrance for beds, walls and balconies',
    lede: 'Seasonal colour for every part of a garden, from bougainvillea that covers a wall or pergola to compact bloomers for a balcony and bulbs for a bed edge.',
    related: ['ornamental-topiary-plants', 'outdoor-plants', 'ground-cover-landscape-plants'],
    faqs: [
      { q: 'What colours of bougainvillea does SABSN list?', a: 'The catalogue lists bougainvillea in white, pink, red, orange and yellow. Ask the nursery which colours and sizes are available at the time of your visit.' },
      { q: 'How much sun do flowering plants need?', a: 'Most flowering plants bloom best with at least five to six hours of sun. Remove spent flowers to encourage new buds, and use a bloom-boosting feed before the flowering season.' },
      { q: 'Can I buy flowering plants in bulk for an event or project?', a: 'Yes. SABSN accepts bulk orders for flowering plants. Share the varieties, colours and quantities you need to confirm availability and pricing.' },
    ],
  },
  {
    slug: 'ornamental-topiary-plants',
    title: 'Topiary & Ornamental Ficus Plants | SABSN Nursery',
    description: 'Ficus and malpighia topiaries from SABSN: balls, cones, spirals, tiered and cloud forms, garden arches and animal shapes for entrances and formal gardens.',
    h1: 'Ornamental & Topiary Plants',
    h1Sub: 'sculpted ficus and malpighia forms',
    lede: 'Trained ficus and malpighia shaped into balls, cones, spirals, tiered forms, arches and animal figures, for entrances, driveways, formal gardens, lobbies and event décor.',
    related: ['outdoor-plants', 'flowering-plants', 'indoor-plants'],
    faqs: [
      { q: 'What topiary shapes does SABSN list?', a: 'The catalogue lists ficus and malpighia topiaries in ball, cone, triangle, spiral, step and multi-tier forms, umbrella and cloud topiaries, a living garden arch, and figures such as an elephant, peacock, dolphin, deer and giraffe. Confirm the shapes and sizes available with the nursery.' },
      { q: 'How do I keep a topiary in shape?', a: 'Trim lightly and often to hold the shape, keep the soil evenly moist but never waterlogged, and turn potted topiaries so they grow evenly on every side.' },
      { q: 'Can SABSN supply topiaries for an entrance or event?', a: 'Yes. Contact the nursery with the shapes, sizes and quantity you need, and the location, to check availability, delivery and pricing.' },
    ],
  },
  {
    slug: 'avenue-shade-trees',
    title: 'Avenue & Shade Trees: Neem, Gulmohar, Kadamba | SABSN',
    description: 'Avenue and shade trees from SABSN, including neem, gulmohar, kadamba, ashoka, mahogany, terminalia, arjun and bottle brush, for roadsides, campuses and layouts.',
    h1: 'Avenue & Shade Trees',
    h1Sub: 'canopies for roads, campuses and layouts',
    lede: 'Trees raised to grow into generous canopies for avenues, campuses, housing layouts, parking areas and larger gardens that need shade for years to come.',
    related: ['native-forest-trees', 'outdoor-plants', 'fruit-plants'],
    faqs: [
      { q: 'Which avenue trees does SABSN list?', a: 'The catalogue lists avenue and shade trees including Neem, Gulmohar, Kadamba, Ashoka, Mahogany, Terminalia, Arjun, Badham, Ponna and green and golden bottle brush. Contact the nursery to confirm species, sizes and quantities.' },
      { q: 'When is the best time to plant avenue trees?', a: 'Plant at the start of the monsoon for the best establishment, stake young trees until the roots take hold, and water weekly through the first two summers.' },
      { q: 'Does SABSN take bulk orders for avenue planting?', a: 'Yes. SABSN accepts bulk orders for avenues, campuses, layouts and plantation projects, and also offers plant supply and installation. Share your species list and quantities for availability and pricing.' },
    ],
  },
  {
    slug: 'fruit-plants',
    title: 'Fruit Plants: Mango, Coconut, Jamun & More | SABSN',
    description: 'Fruit plants from SABSN: mango, Malayan coconut, jamun, sapota, litchi, avocado, pomegranate, lemon and more for home gardens, farms and orchards.',
    h1: 'Fruit Plants',
    h1Sub: 'for home gardens, terraces, farms and orchards',
    lede: 'Fruit plants for a single backyard tree, a terrace orchard or a full farm planting, from mango and coconut to jamun, sapota, citrus and less common fruits.',
    related: ['native-forest-trees', 'avenue-shade-trees', 'outdoor-plants'],
    faqs: [
      { q: 'Which fruit plants does SABSN list?', a: 'The catalogue lists mango (including Kesari), Malayan coconut, Thai red papaya, amla, jamun, sapota, litchi, avocado, pomegranate, sweet orange, lemon, star fruit, jackfruit, tamarind, pomelo and more. Contact the nursery to confirm the varieties available now.' },
      { q: 'Do grafted fruit plants fruit sooner?', a: 'Yes. Grafted plants generally fruit sooner than seedlings. Mulch around the base to hold moisture, and prune after harvest to keep the tree productive.' },
      { q: 'Can I buy fruit plants in bulk for a farm or orchard?', a: 'Yes. SABSN accepts bulk orders for orchards and plantations, and offers plant delivery. Share the varieties and quantities you need to confirm availability, delivery and pricing.' },
    ],
  },
  {
    slug: 'native-forest-trees',
    title: 'Native & Forest Trees: Banyan, Peepal, Teak | SABSN',
    description: 'Native and forest trees from SABSN: banyan, peepal, neem, teak, arjun, pongamia, kadamba, jamun, tamarind, palmyra and bamboo for afforestation and green belts.',
    h1: 'Native & Forest Trees',
    h1Sub: 'for afforestation, green belts and natural landscapes',
    lede: 'Indigenous trees that support birds, pollinators and healthy soil, for afforestation drives, farm boundaries, institutions, green belts and woodland planting.',
    related: ['avenue-shade-trees', 'fruit-plants', 'ground-cover-landscape-plants'],
    faqs: [
      { q: 'Which native trees does SABSN list?', a: 'The catalogue lists native and forest trees including Banyan, Peepal, Neem, Teak, Arjun, Pongamia, Kadamba, Jamun, Tamarind, Amla, Palmyra, Mahogany and Bamboo. Confirm species and sapling sizes with the nursery.' },
      { q: 'Why plant native trees?', a: 'Native trees adapt well to local rainfall and support local birds and pollinators. Plant them in groups for a woodland effect, and protect young saplings from grazing animals.' },
      { q: 'Does SABSN supply saplings for afforestation drives?', a: 'Yes. SABSN accepts bulk orders for plantation and afforestation requirements. Contact the nursery with the species and quantities to confirm availability and pricing.' },
    ],
  },
  {
    slug: 'ground-cover-landscape-plants',
    title: 'Ground Cover & Landscape Plants | SABSN Nursery',
    description: 'Ground cover and landscape plants from SABSN: liriope, ophiopogon, zephyr lily, duranta, croton, snake plant and clumping bamboo for borders and beds.',
    h1: 'Ground Cover & Landscape Plants',
    h1Sub: 'low greenery, edging and screening',
    lede: 'Low greenery, edging plants and clumping bamboo that knit a landscape together, cover bare soil and give beds, borders and pathways a finished look.',
    related: ['flowering-plants', 'outdoor-plants', 'ornamental-topiary-plants'],
    faqs: [
      { q: 'Which ground cover plants does SABSN list?', a: 'The catalogue lists Liriope, Ophiopogon, Zephyr Lily, Iris, Duranta, Croton, Snake Plant, Alocasia and multiplex and clumping bamboo. Confirm availability and quantities with the nursery.' },
      { q: 'How do I get even ground cover quickly?', a: 'Plant closely for quicker, even coverage, keep watering steady until the plants spread, and trim the edges to keep borders crisp.' },
      { q: 'Can SABSN plant ground cover for a landscape project?', a: 'Yes. SABSN offers plant supply and installation and landscaping for residential and commercial sites. Contact the nursery with the area and plant list.' },
    ],
  },
];

export const CATEGORY_PAGE_BY_SLUG = Object.fromEntries(CATEGORY_PAGES.map((c) => [c.slug, c]));
export const categoryPath = (slug) => `/plants/${slug}/`;
