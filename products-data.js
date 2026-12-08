/* ==========================================================================
   Shagun Dry Fruits — Product Catalog Data (Vanilla JS)
   16 unique Shagun products (zero duplicates), matched to relative filenames.
   Products without a net weight printed on the front offer 250 g, 500 g & 1 kg.
   ========================================================================== */

window.SHAGUN_PRODUCTS = [
  {
    id: 'cashew-250g-pouch',
    index: '01',
    name: 'Cashew',
    category: 'Cashews',
    packSize: '250 g pouch',
    packUnit: 'pouch',
    packOptions: ['250 g', '500 g', '1 kg'],
    packFormat: 'Stand-up Zipper Pouch',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-cashew-pouch.webp',
    alt: 'Shagun Dry Fruits Cashews resealable vacuum pouch',
    description:
      'Plump, naturally creamy whole raw cashews sealed in a resealable vacuum zipper pouch to preserve sweetness and crunch from our Jaipur facility to your shelf.',
    highlights: [
      'Available in 250 g, 500 g, and 1 kg resealable pouches',
      'Whole hand-graded raw cashew kernels',
      'Ideal for everyday snacking, sweets, and retail supply'
    ]
  },
  {
    id: 'cashew-roasted-salted-crispy-box',
    index: '02',
    name: 'Cashew Roasted & Salted (Crispy)',
    category: 'Cashews',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g', '500 g', '1 kg'],
    packFormat: 'Vacuum-Packed Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-cashew-roasted-salted-crispy-box.jpg',
    alt: 'Shagun Dry Fruits Cashew Roasted and Salted Crispy vacuum box',
    description:
      'Classic whole cashews slow-roasted for a crisp bite and lightly seasoned with fine salt. Sealed under vacuum inside our signature royal-blue Crispy carton.',
    highlights: [
      'Available in 250 g, 500 g, and 1 kg vacuum-packed boxes',
      'Evenly roasted whole cashews with light salted finish',
      'Vacuum-sealed for crisp crunch across seasons'
    ]
  },
  {
    id: 'cashew-salted-black-pepper-250g-box',
    index: '03',
    name: 'Cashew Salted & Black Pepper',
    category: 'Cashews',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g'],
    packFormat: 'Vacuum-Packed Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-cashew-salted-black-pepper-box.jpg',
    alt: 'Shagun Dry Fruits Cashew Salted and Black Pepper 250 g vacuum box',
    description:
      'Crisply roasted whole cashews seasoned with fine salt and freshly cracked black pepper. Vacuum-packed inside a sturdy display carton for balanced savoury crunch.',
    highlights: [
      'Evenly roasted whole cashews with bold black pepper finish',
      'Vacuum-sealed inner pouch inside protective 250 g carton',
      'Ready-to-serve savoury snack for retail counters'
    ]
  },
  {
    id: 'cashew-masala-peri-peri-250g-box',
    index: '04',
    name: 'Cashew Masala & Peri Peri',
    category: 'Cashews',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g'],
    packFormat: 'Vacuum-Packed Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-cashew-masala-peri-peri-box.jpg',
    alt: 'Shagun Dry Fruits Cashew Masala and Peri Peri 250 g vacuum box',
    description:
      'Whole roasted cashews tossed in a lively blend of Indian masala and zesty peri-peri spices. Crafted for customers looking for flavourful crunch without losing nut quality.',
    highlights: [
      'Spiced masala & peri-peri coating on whole roasted cashews',
      'Vacuum-packed for crisp texture across seasons',
      'High-demand flavoured variety for retailers and distributors'
    ]
  },
  {
    id: 'california-almonds-regular-250g-pouch',
    index: '05',
    name: 'California Almonds Regular',
    category: 'Almonds',
    packSize: '250 g pouch',
    packUnit: 'pouch',
    packOptions: ['250 g'],
    packFormat: 'Stand-up Zipper Pouch',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-california-almonds-pouch.webp',
    alt: 'Shagun Dry Fruits California Almonds Regular 250 g resealable pouch',
    description:
      'Wholesome, naturally crisp raw California almonds packed in a convenient stand-up vacuum pouch. A dependable everyday staple for family kitchens and retail shelves.',
    highlights: [
      '100% natural raw California almond kernels',
      'Vacuum-packed resealable 250 g pouch',
      'Suited for morning soaking, snacking, and festive recipes'
    ]
  },
  {
    id: 'almond-diamond-250g-box',
    index: '06',
    name: 'Almond Diamond',
    category: 'Almonds',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g', '500 g', '1 kg'],
    packFormat: 'Vacuum-Packed Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-almond-diamond-box.webp',
    alt: 'Shagun Dry Fruits Almond Diamond vacuum box',
    description:
      'Diamond-grade California almonds selected for generous kernel size and uniform bite. Dry-roasted, lightly salted, and vacuum-packed inside our signature teal Diamond carton.',
    highlights: [
      'Available in 250 g, 500 g, and 1 kg vacuum-packed boxes',
      'Selected bold Diamond-grade California almond kernels',
      'Lightly roasted & salted with clean nutty snap'
    ]
  },
  {
    id: 'almond-gold-250g-box',
    index: '07',
    name: 'Almond Gold',
    category: 'Almonds',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g', '500 g', '1 kg'],
    packFormat: 'Vacuum-Packed Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-almond-gold-box.webp',
    alt: 'Shagun Dry Fruits Almond Gold vacuum box',
    description:
      'Golden-roasted California almonds crafted for crisp everyday enjoyment. Packed under vacuum in our vibrant Shagun Gold box to keep every kernel crunchy.',
    highlights: [
      'Available in 250 g, 500 g, and 1 kg vacuum-packed boxes',
      'Consistent Gold-grade California roasted almonds',
      'Balanced light seasoning and toasty aroma'
    ]
  },
  {
    id: 'mamra-giri-alishaan-250g-box',
    index: '08',
    name: 'Mamra Giri Alishaan',
    category: 'Mamra Giri',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g'],
    packFormat: 'Signature Reserve Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-mamra-giri-alishaan-box.webp',
    alt: 'Shagun Dry Fruits Mamra Giri Alishaan 250 g box',
    description:
      'Our reserve Mamra Giri Alishaan offers naturally oil-rich, sweet-tasting almond kernels prized for traditional daily nourishment, milkshakes, and rich Indian sweets.',
    highlights: [
      'Premium Alishaan-grade unpolished Mamra almond kernels',
      'Naturally rich in sweet almond oil and delicate crunch',
      'Presented in our royal purple-and-gold 250 g box'
    ]
  },
  {
    id: 'mamra-giri-shaan-250g-box',
    index: '09',
    name: 'Mamra Giri Shaan',
    category: 'Mamra Giri',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g'],
    packFormat: 'Classic Heritage Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-mamra-giri-shaan-box.webp',
    alt: 'Shagun Dry Fruits Mamra Giri Shaan 250 g box',
    description:
      'Authentic heritage Mamra almond kernels curated for regular household wellness. Naturally sweet and unbleached, ideal for soaking overnight or grinding into badam kheer.',
    highlights: [
      'Natural Shaan-grade Mamra Giri almond kernels',
      'Distinct earthy sweetness and rich nutritional value',
      'Hygienically packed 250 g carton for retail partners'
    ]
  },
  {
    id: 'california-pistachio-roasted-salted-box',
    index: '10',
    name: 'California Pistachio Roasted & Salted',
    category: 'Pistachios',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g', '500 g', '1 kg'],
    packFormat: 'Emerald & Gold Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-roasted-salted-pistachio-box.webp',
    alt: 'Shagun Dry Fruits California Pistachio Roasted and Salted in-shell box',
    description:
      'Naturally open in-shell California pistachios slow-roasted in small batches and lightly dusted with salt to bring out their buttery emerald kernels.',
    highlights: [
      'Available in 250 g, 500 g, and 1 kg boxes',
      'Naturally open shells for effortless snacking',
      'Rich source of dietary fiber, potassium, and antioxidants'
    ]
  },
  {
    id: 'natural-pistachios-250g-pouch',
    index: '11',
    name: '100% Natural Pistachios',
    category: 'Pistachios',
    packSize: '250 g pouch',
    packUnit: 'pouch',
    packOptions: ['250 g'],
    packFormat: 'Stand-up Zipper Pouch',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-pistachios-pouch.webp',
    alt: 'Shagun Dry Fruits 100% Natural Pistachios 250 g pouch',
    description:
      'Vibrant green-hearted natural pistachios sealed in our lime-accent stand-up pouch. Vacuum-packed for peak aroma and crisp crunch.',
    highlights: [
      '100% natural premium-quality in-shell pistachios',
      'Resealable 250 g vacuum stand-up pouch',
      'Ideal for snacking or garnishing traditional desserts'
    ]
  },
  {
    id: 'walnuts-natural-in-shell-1kg-box',
    index: '12',
    name: 'Walnuts Natural In Shell',
    category: 'Walnuts',
    packSize: '1 kg box',
    packUnit: 'box',
    packOptions: ['1 kg'],
    packFormat: '1 kg Family Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-walnuts-in-shell-box.webp',
    alt: 'Shagun Dry Fruits Walnuts Natural In Shell 1 kg box',
    description:
      'Whole uncracked walnuts protected inside their natural thin shells until the moment you crack them, retaining sweet oil richness and crisp texture.',
    highlights: [
      'Whole natural thin-shelled walnuts (1 kg / 2.2 lbs box)',
      'Naturally rich in Omega-3s, antioxidants, protein, and fiber',
      'Protected in shell for long-lasting pantry freshness'
    ]
  },
  {
    id: 'walnuts-20-20-250g-box',
    index: '13',
    name: 'Walnuts 20-20',
    category: 'Walnuts',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g'],
    packFormat: 'Vacuum-Packed Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-walnut-20-20-box.webp',
    alt: 'Shagun Dry Fruits Walnuts 20-20 Natural Kernel Giri 250 g vacuum box',
    description:
      'Our everyday 20-20 natural walnut kernel (giri) assortment combining generous halves and clean pieces, vacuum-packed for crisp, bitterness-free taste.',
    highlights: [
      'Balanced 20-20 blend of walnut halves and clean pieces',
      'Rich in plant Omega-3s, minerals, and vitamins',
      'Vacuum-packed 250 g retail carton'
    ]
  },
  {
    id: 'walnuts-broken-250g-box',
    index: '14',
    name: 'Walnuts Broken',
    category: 'Walnuts',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g'],
    packFormat: 'Vacuum-Packed Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-walnut-broken-box.webp',
    alt: 'Shagun Dry Fruits Walnuts Broken Natural Kernel Giri 250 g vacuum box',
    description:
      'Cleanly sifted natural walnut kernel pieces vacuum-packed for peak freshness. A versatile, high-value staple for baking, smoothies, halwa, and daily nutrition.',
    highlights: [
      '100% pure natural walnut pieces with zero shell fragments',
      'Significant source of Omega-3 fatty acids and dietary fiber',
      'Vacuum-packed 250 g box for extended crispness'
    ]
  },
  {
    id: 'premium-anjeer-250g-box',
    index: '15',
    name: 'Premium Anjeer (Dry Fig)',
    category: 'Anjeer',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g'],
    packFormat: 'Gold Reserve Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-premium-anjeer-box.webp',
    alt: 'Shagun Dry Fruits Premium Anjeer Dry Fig 250 g box',
    description:
      'Plump, sun-dried golden figs hand-picked for tender chew and natural honey-like sweetness. Hygienically packed in our gold reserve 250 g carton.',
    highlights: [
      'Selected jumbo sun-dried golden figs with no added sugar',
      'Naturally rich in soluble fiber, calcium, and iron',
      'Hygienically packed 250 g (8.81 oz) presentation box'
    ]
  },
  {
    id: 'regular-anjeer-250g-box',
    index: '16',
    name: 'Regular Anjeer (Dry Fig)',
    category: 'Anjeer',
    packSize: '250 g box',
    packUnit: 'box',
    packOptions: ['250 g'],
    packFormat: 'Classic Pantry Box',
    priceLabel: 'Price on request',
    imageFile: 'assets/images/shagun-regular-anjeer-box.webp',
    alt: 'Shagun Dry Fruits Regular Anjeer Dry Fig 250 g box',
    description:
      'Wholesome everyday sun-dried figs prized across Indian households for gentle natural sweetness, digestive wellness, and daily vitality.',
    highlights: [
      'Naturally sun-dried whole figs with no preservatives',
      'Dependable everyday source of fiber and trace minerals',
      'Hygienically packed 250 g (8.81 oz) retail carton'
    ]
  }
];
