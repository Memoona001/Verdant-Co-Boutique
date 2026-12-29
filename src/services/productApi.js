// VERDANT & CO. — Final Curated Modern Modest Catalog (Women, Men, Kids & Luxury Accessories)

export const API_CATEGORIES = [
  { slug: 'women-modest', label: 'Women', sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  { slug: 'tops', label: 'Tops & Knitwear', sizes: ['S', 'M', 'L', 'XL'] },
  { slug: 'men', label: 'Men', sizes: ['S', 'M', 'L', 'XL', 'XXL'] },
  { slug: 'kids', label: 'Kids', sizes: ['2-4Y', '4-6Y', '6-8Y', '8-10Y'] },
  { slug: 'womens-bags', label: 'Luxury Bags', sizes: ['Mini', 'Regular', 'Tote'] },
  { slug: 'womens-jewellery', label: 'Fine Jewellery', sizes: ['One Size', 'Small', 'Medium'] },
  { slug: 'sunglasses', label: 'Eyewear', sizes: ['52mm', '55mm', '58mm'] },
  { slug: 'fragrances', label: 'Fragrances', sizes: ['30ml', '50ml', '100ml'] }
]

const CURATED_PRODUCTS = [
  // WOMEN — MODERN MODEST OUTERWEAR & DRESSES
  {
    id: 101,
    title: 'Tailored Sand Trench Dress',
    description: 'Modern full-length double-breasted trench silhouette with tie belt, clean lapels, and modest full sleeves.',
    categorySlug: 'women-modest',
    categoryLabel: 'Women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    price: 148.00,
    discountPercentage: 15,
    rating: 4.9,
    brand: 'VERDANT & CO.',
    stock: 14,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 102,
    title: 'Ivory Minimalist Coat Ensemble',
    description: 'Effortless oversized wool-blend cream coat styled over wide-leg tailored trousers for refined modest chic.',
    categorySlug: 'women-modest',
    categoryLabel: 'Women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    price: 168.00,
    discountPercentage: 10,
    rating: 4.8,
    brand: 'ATELIER V.',
    stock: 9,
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 103,
    title: 'Camel Longline Belted Overcoat',
    description: 'Architectural camel-toned modest maxi coat crafted from softly brushed wool for autumn and winter layering.',
    categorySlug: 'women-modest',
    categoryLabel: 'Women',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    price: 175.00,
    discountPercentage: 0,
    rating: 4.9,
    brand: 'VERDANT & CO.',
    stock: 11,
    image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=800&q=80'
  },

  // TOPS & KNITWEAR (Modern & Modest)
  {
    id: 201,
    title: 'Pearl Satin Long-Sleeve Shirt',
    description: 'Crisp pearl-white satin button-down shirt with concealed placket and structured cuffs for timeless elegance.',
    categorySlug: 'tops',
    categoryLabel: 'Tops & Knitwear',
    sizes: ['S', 'M', 'L', 'XL'],
    price: 68.00,
    discountPercentage: 10,
    rating: 4.8,
    brand: 'VERDANT & CO.',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 202,
    title: 'Sage Relaxed Knit Sweater',
    description: 'Cozy full-sleeve knit pullover in muted sage tone offering soft warmth and relaxed modest coverage.',
    categorySlug: 'tops',
    categoryLabel: 'Tops & Knitwear',
    sizes: ['S', 'M', 'L', 'XL'],
    price: 62.00,
    discountPercentage: 0,
    rating: 4.7,
    brand: 'SOLSTICE',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 203,
    title: 'Noir Structured Ribbed Pullover',
    description: 'Minimalist crew-neck ribbed sweater in deep obsidian black ideal for effortless capsule wardrobes.',
    categorySlug: 'tops',
    categoryLabel: 'Tops & Knitwear',
    sizes: ['S', 'M', 'L', 'XL'],
    price: 74.00,
    discountPercentage: 12,
    rating: 4.9,
    brand: 'ATELIER V.',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80'
  },

  // MEN (Modern Tailored Menswear)
  {
    id: 701,
    title: 'Classic Oxford Button-Down Shirt',
    description: 'Tailored long-sleeve cotton Oxford shirt in crisp neutral tones built for smart-casual sophistication.',
    categorySlug: 'men',
    categoryLabel: 'Men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 65.00,
    discountPercentage: 10,
    rating: 4.8,
    brand: 'VERDANT MEN',
    stock: 22,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 702,
    title: 'Structured Wool Overcoat',
    description: 'Mid-length tailored winter overcoat crafted from warm brushed wool blend with crisp notched lapels.',
    categorySlug: 'men',
    categoryLabel: 'Men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 195.00,
    discountPercentage: 15,
    rating: 4.9,
    brand: 'VERDANT MEN',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 703,
    title: 'Minimalist Knit Crewneck',
    description: 'Soft combed-cotton long-sleeve sweater tailored for clean everyday layering and comfort.',
    categorySlug: 'men',
    categoryLabel: 'Men',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    price: 78.00,
    discountPercentage: 0,
    rating: 4.7,
    brand: 'ATELIER V.',
    stock: 16,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80'
  },

  // KIDS
  {
    id: 801,
    title: 'Kids Warm Knit Cardigan Set',
    description: 'Cozy full-sleeve organic cotton knit cardigan designed for gentle all-day comfort.',
    categorySlug: 'kids',
    categoryLabel: 'Kids',
    sizes: ['2-4Y', '4-6Y', '6-8Y', '8-10Y'],
    price: 42.00,
    discountPercentage: 10,
    rating: 4.9,
    brand: 'VERDANT KIDS',
    stock: 19,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 802,
    title: 'Junior Classic Denim Jacket',
    description: 'Durable lined denim jacket with soft cotton sleeves built for school and weekend outings.',
    categorySlug: 'kids',
    categoryLabel: 'Kids',
    sizes: ['2-4Y', '4-6Y', '6-8Y', '8-10Y'],
    price: 49.00,
    discountPercentage: 0,
    rating: 4.8,
    brand: 'VERDANT KIDS',
    stock: 14,
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 803,
    title: 'Kids Cotton Hooded Sweatshirt',
    description: 'Breathable brushed fleece hoodie in soft neutral tones for playful everyday warmth.',
    categorySlug: 'kids',
    categoryLabel: 'Kids',
    sizes: ['2-4Y', '4-6Y', '6-8Y', '8-10Y'],
    price: 36.00,
    discountPercentage: 15,
    rating: 4.8,
    brand: 'VERDANT KIDS',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80'
  },

  // LUXURY BAGS
  {
    id: 301,
    title: 'Forest Leather Structured Tote',
    description: 'Full-grain emerald calfskin tote with brushed gold hardware and spacious suede lining.',
    categorySlug: 'womens-bags',
    categoryLabel: 'Luxury Bags',
    sizes: ['Mini', 'Regular', 'Tote'],
    price: 210.00,
    discountPercentage: 15,
    rating: 4.9,
    brand: 'VERDANT & CO.',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 302,
    title: 'Cognac Saddle Crossbody',
    description: 'Classic curved saddle bag crafted from supple cognac leather with adjustable shoulder strap.',
    categorySlug: 'womens-bags',
    categoryLabel: 'Luxury Bags',
    sizes: ['Mini', 'Regular', 'Tote'],
    price: 165.00,
    discountPercentage: 5,
    rating: 4.8,
    brand: 'MAISON LUNE',
    stock: 11,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 303,
    title: 'Noir Quilted Mini Clutch',
    description: 'Evening quilted leather clutch with detachable chain strap and magnetic clasp.',
    categorySlug: 'womens-bags',
    categoryLabel: 'Luxury Bags',
    sizes: ['Mini', 'Regular', 'Tote'],
    price: 138.00,
    discountPercentage: 0,
    rating: 4.7,
    brand: 'ATELIER V.',
    stock: 16,
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80'
  },

  // FINE JEWELLERY
  {
    id: 401,
    title: '18K Gold Emerald Pendant',
    description: 'Delicate 18K gold vermeil chain featuring a hand-cut deep green emerald centerpiece.',
    categorySlug: 'womens-jewellery',
    categoryLabel: 'Fine Jewellery',
    sizes: ['One Size', 'Small', 'Medium'],
    price: 185.00,
    discountPercentage: 10,
    rating: 4.9,
    brand: 'VERDANT FINE',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 402,
    title: 'Sculpted Pearl Drop Earrings',
    description: 'Freshwater baroque pearl earrings suspended from minimalist gold-plated hoops.',
    categorySlug: 'womens-jewellery',
    categoryLabel: 'Fine Jewellery',
    sizes: ['One Size', 'Small', 'Medium'],
    price: 92.00,
    discountPercentage: 0,
    rating: 4.8,
    brand: 'AURELIA',
    stock: 14,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 403,
    title: 'Minimalist Diamond Cuff Ring',
    description: 'Stackable gold-toned open band set with micro-pavé cubic zirconia accents.',
    categorySlug: 'womens-jewellery',
    categoryLabel: 'Fine Jewellery',
    sizes: ['One Size', 'Small', 'Medium'],
    price: 118.00,
    discountPercentage: 15,
    rating: 4.7,
    brand: 'VERDANT FINE',
    stock: 19,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80'
  },

  // EYEWEAR
  {
    id: 501,
    title: 'Obsidian Cat-Eye Sunglasses',
    description: 'Hand-polished acetate cat-eye frames with UV400 polarized dark smoke lenses.',
    categorySlug: 'sunglasses',
    categoryLabel: 'Eyewear',
    sizes: ['52mm', '55mm', '58mm'],
    price: 110.00,
    discountPercentage: 10,
    rating: 4.8,
    brand: 'OPTICA V.',
    stock: 17,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 502,
    title: 'Tortoise Aviator Frames',
    description: 'Retro-inspired tortoiseshell metal aviators engineered for ultra-light comfort.',
    categorySlug: 'sunglasses',
    categoryLabel: 'Eyewear',
    sizes: ['52mm', '55mm', '58mm'],
    price: 98.00,
    discountPercentage: 0,
    rating: 4.7,
    brand: 'SOLSTICE',
    stock: 13,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 503,
    title: 'Brushed Gold Hex Frames',
    description: 'Geometric hexagonal titanium frames with subtle emerald-tinted lenses.',
    categorySlug: 'sunglasses',
    categoryLabel: 'Eyewear',
    sizes: ['52mm', '55mm', '58mm'],
    price: 125.00,
    discountPercentage: 12,
    rating: 4.9,
    brand: 'OPTICA V.',
    stock: 9,
    image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80'
  },

  // FRAGRANCES
  {
    id: 601,
    title: 'Emerald Oud Eau de Parfum',
    description: 'Rich smoky oud layered with crisp bergamot, white cedar, and warm amber resin.',
    categorySlug: 'fragrances',
    categoryLabel: 'Fragrances',
    sizes: ['30ml', '50ml', '100ml'],
    price: 145.00,
    discountPercentage: 10,
    rating: 4.9,
    brand: 'VERDANT SCENT',
    stock: 16,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 602,
    title: 'Botanica Rose & Fig Elixir',
    description: 'Fresh green fig leaf balanced with velvet damask rose and soft cashmere musk.',
    categorySlug: 'fragrances',
    categoryLabel: 'Fragrances',
    sizes: ['30ml', '50ml', '100ml'],
    price: 122.00,
    discountPercentage: 0,
    rating: 4.8,
    brand: 'MAISON LUNE',
    stock: 22,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 603,
    title: 'Noir Vetiver Reserve',
    description: 'Earthy Haitian vetiver blended with black pepper, iris root, and tonka bean.',
    categorySlug: 'fragrances',
    categoryLabel: 'Fragrances',
    sizes: ['30ml', '50ml', '100ml'],
    price: 158.00,
    discountPercentage: 15,
    rating: 4.9,
    brand: 'VERDANT SCENT',
    stock: 11,
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=800&q=80'
  }
]

export async function fetchAllProducts() {
  return CURATED_PRODUCTS.map((item) => ({
    ...item,
    images: [item.image]
  }))
}
