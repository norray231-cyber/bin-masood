/**
 * BIN-MASOOD Product Database
 * All product data using local assets
 */

const PRODUCTS = [
  // LAWN COLLECTION
  {
    id: 'lawn-001',
    name: 'Floral Paradise 3PC',
    category: 'lawn',
    price: 4250,
    oldPrice: 5500,
    badge: 'Sale',
    images: [
      'assets/1_4650f115-516e-44cf-9edd-b8718d915a17.jpg',
      'assets/3_a149a6c7-6087-46bd-956e-1a80a6ff5af0.jpg',
      'assets/4_31407e7e-15ae-40e8-b955-ff045d1d038e.jpg'
    ],
    description: 'Elegant floral printed lawn suit with intricate embroidery on neckline and borders. Perfect for summer occasions.',
    details: {
      fabric: 'Premium Lawn',
      pieces: '3 Piece (Shirt, Dupatta, Trouser)',
      shirt: 'Embroidered Front & Back - 2.5m',
      dupatta: 'Printed Chiffon - 2.5m',
      trouser: 'Plain Cambric - 2.5m',
      weight: '1.2 kg'
    },
    colors: ['Pink', 'Blue', 'Green'],
    rating: 4.8,
    reviews: 124,
    inStock: true
  },
  {
    id: 'lawn-002',
    name: 'Royal Embroidered Lawn',
    category: 'lawn',
    price: 5850,
    oldPrice: null,
    badge: 'New',
    images: [
      'assets/5_0d426b69-e837-4bf9-8958-2a90f913458f.jpg',
      'assets/6_47393bed-ce59-4694-9b00-8ecc45cf5683.jpg'
    ],
    description: 'Luxurious embroidered lawn with gold thread work. A masterpiece for festive celebrations.',
    details: {
      fabric: 'Swiss Lawn',
      pieces: '3 Piece (Shirt, Dupatta, Trouser)',
      shirt: 'Heavy Embroidered Front - 2.5m',
      dupatta: 'Embroidered Organza - 2.5m',
      trouser: 'Embroidered Cambric - 2.5m',
      weight: '1.4 kg'
    },
    colors: ['White', 'Peach'],
    rating: 4.9,
    reviews: 89,
    inStock: true
  },
  {
    id: 'lawn-003',
    name: 'Summer Breeze Collection',
    category: 'lawn',
    price: 3450,
    oldPrice: null,
    badge: null,
    images: [
      'assets/1_5a0fd4f2-50ef-4105-a1e0-4abdb6dc5fca.jpg',
      'assets/2_bfcbbe65-a696-44f8-85d3-5205a81fbf93.jpg'
    ],
    description: 'Light and breathable lawn perfect for everyday summer wear. Soft pastels with minimal prints.',
    details: {
      fabric: 'Cotton Lawn',
      pieces: '2 Piece (Shirt, Dupatta)',
      shirt: 'Printed Front & Back - 2.5m',
      dupatta: 'Printed Lawn - 2.5m',
      trouser: 'Not Included',
      weight: '0.8 kg'
    },
    colors: ['Sky Blue', 'Mint', 'Lavender'],
    rating: 4.6,
    reviews: 156,
    inStock: true
  },
  {
    id: 'lawn-004',
    name: 'Digital Bloom Print',
    category: 'lawn',
    price: 3950,
    oldPrice: 4500,
    badge: 'Hot',
    images: [
      'assets/4_4fa5c58c-69a7-4c3b-8964-df2168f1bf2f.jpg',
      'assets/17_b1448f86-04eb-4909-9956-1b0f4a75e1fd.jpg'
    ],
    description: 'Modern digital prints with vibrant colors. Contemporary design for the fashion-forward woman.',
    details: {
      fabric: 'Digital Print Lawn',
      pieces: '3 Piece',
      shirt: 'Digital Print - 2.5m',
      dupatta: 'Digital Print Silk - 2.5m',
      trouser: 'Plain Cambric - 2.5m',
      weight: '1.1 kg'
    },
    colors: ['Multi'],
    rating: 4.7,
    reviews: 203,
    inStock: true
  },
  // COTTON COLLECTION
  {
    id: 'cotton-001',
    name: 'Classic Cotton Comfort',
    category: 'cotton',
    price: 2850,
    oldPrice: null,
    badge: null,
    images: [
      'assets/2_7f4a050f-1aa5-4edf-870d-4563efd3156b.jpg',
      'assets/1_a9631a4c-7d3c-413d-be80-70fff38c5655.jpg'
    ],
    description: 'Pure cotton suit for ultimate comfort. Ideal for daily wear with elegant simplicity.',
    details: {
      fabric: '100% Cotton',
      pieces: '2 Piece',
      shirt: 'Printed Cotton - 2.5m',
      dupatta: 'Cotton Net - 2.5m',
      trouser: 'Not Included',
      weight: '0.9 kg'
    },
    colors: ['White', 'Beige', 'Grey'],
    rating: 4.5,
    reviews: 178,
    inStock: true
  },
  {
    id: 'cotton-002',
    name: 'Embroidered Cotton Elegance',
    category: 'cotton',
    price: 4150,
    oldPrice: 4800,
    badge: 'Sale',
    images: [
      'assets/2_dae3a57b-9572-4fa7-8176-a5d5c0de6630.jpg',
      'assets/3_10a1f0e2-b244-4f4f-8e82-c70bf05aca9e.jpg'
    ],
    description: 'Beautifully embroidered cotton with traditional motifs. Perfect blend of comfort and style.',
    details: {
      fabric: 'Premium Cotton',
      pieces: '3 Piece',
      shirt: 'Embroidered Front - 2.5m',
      dupatta: 'Embroidered Cotton - 2.5m',
      trouser: 'Plain Cotton - 2.5m',
      weight: '1.3 kg'
    },
    colors: ['Maroon', 'Navy', 'Black'],
    rating: 4.8,
    reviews: 92,
    inStock: true
  },
  // LINEN COLLECTION
  {
    id: 'linen-001',
    name: 'Winter Linen Luxury',
    category: 'linen',
    price: 5450,
    oldPrice: null,
    badge: 'Premium',
    images: [
      'assets/5_d084aa2f-55e4-4317-a5b7-19a6865c7f64.jpg',
      'assets/7_50750bf1-ed94-458f-a198-666e0534ac7c.jpg'
    ],
    description: 'Premium linen suit for winter elegance. Warm, sophisticated, and timeless.',
    details: {
      fabric: 'Pure Linen',
      pieces: '3 Piece',
      shirt: 'Embroidered Linen - 2.5m',
      dupatta: 'Wool Shawl - 2.5m',
      trouser: 'Plain Linen - 2.5m',
      weight: '1.6 kg'
    },
    colors: ['Burgundy', 'Forest Green', 'Mustard'],
    rating: 4.9,
    reviews: 67,
    inStock: true
  },
  {
    id: 'linen-002',
    name: 'Printed Linen Charm',
    category: 'linen',
    price: 4750,
    oldPrice: 5200,
    badge: 'Sale',
    images: [
      'assets/1_c0ae3a4d-5be2-447f-bb42-eb739d00a3f9.jpg',
      'assets/2_ff4e57ce-c508-41c1-bd98-6d7a46e55c20.jpg'
    ],
    description: 'Artistic prints on premium linen. Modern patterns meet traditional craftsmanship.',
    details: {
      fabric: 'Printed Linen',
      pieces: '3 Piece',
      shirt: 'Digital Print - 2.5m',
      dupatta: 'Printed Pashmina - 2.5m',
      trouser: 'Plain Linen - 2.5m',
      weight: '1.4 kg'
    },
    colors: ['Multi'],
    rating: 4.7,
    reviews: 134,
    inStock: true
  },
  // CHIFFON COLLECTION
  {
    id: 'chiffon-001',
    name: 'Bridal Chiffon Dream',
    category: 'chiffon',
    price: 12500,
    oldPrice: null,
    badge: 'Luxury',
    images: [
      'assets/Festive_Edit_13f455d4-2482-4fb9-a3f3-d6d675d1231c.jpg',
      'assets/Miss_Image_9d029315-77e0-4e21-b3f7-707ce98f3737.jpg'
    ],
    description: 'Exquisite bridal chiffon with heavy hand embroidery. Perfect for your special day.',
    details: {
      fabric: 'Pure Chiffon',
      pieces: '3 Piece',
      shirt: 'Heavy Embroidered - 2.5m',
      dupatta: 'Embroidered Net - 2.5m',
      trouser: 'Raw Silk - 2.5m',
      weight: '1.8 kg'
    },
    colors: ['Ivory', 'Blush Pink', 'Gold'],
    rating: 5.0,
    reviews: 45,
    inStock: true
  },
  {
    id: 'chiffon-002',
    name: 'Festive Chiffon Edit',
    category: 'chiffon',
    price: 8950,
    oldPrice: 10500,
    badge: 'Sale',
    images: [
      'assets/Reshamkari_f14eab76-5573-407c-a742-f9c016859db9.jpg',
      'assets/Signature_d112d59c-842f-4cb1-80fe-b01b31a489a3.jpg'
    ],
    description: 'Elegant festive chiffon with resham embroidery. Perfect for Eid and celebrations.',
    details: {
      fabric: 'Premium Chiffon',
      pieces: '3 Piece',
      shirt: 'Resham Embroidered - 2.5m',
      dupatta: 'Chiffon Dupatta - 2.5m',
      trouser: 'Jamawar - 2.5m',
      weight: '1.5 kg'
    },
    colors: ['Red', 'Green', 'Blue'],
    rating: 4.8,
    reviews: 78,
    inStock: true
  },
  // SILK COLLECTION
  {
    id: 'silk-001',
    name: 'Royal Silk Heritage',
    category: 'silk',
    price: 8950,
    oldPrice: 10500,
    badge: 'Sale',
    images: [
      'assets/Tashkent_1_333457cc-b34b-4b21-a231-21963ac0fbfc.jpg',
      'assets/Image_Single_pic_-_0_1_427bd9a0-e151-4ccc-a379-7d8d5eca4edd.jpg'
    ],
    description: 'Handcrafted silk suit with traditional Pakistani embroidery. A heritage piece.',
    details: {
      fabric: 'Pure Silk',
      pieces: '3 Piece',
      shirt: 'Embroidered Silk - 2.5m',
      dupatta: 'Banarsi Silk - 2.5m',
      trouser: 'Raw Silk - 2.5m',
      weight: '1.5 kg'
    },
    colors: ['Royal Blue', 'Emerald', 'Ruby'],
    rating: 4.9,
    reviews: 78,
    inStock: true
  },
  {
    id: 'silk-002',
    name: 'Signature Silk Collection',
    category: 'silk',
    price: 9500,
    oldPrice: null,
    badge: 'New',
    images: [
      'assets/1st_Page-1_aae3fc90-a425-43c6-9fe0-0506b908d2d9.jpg',
      'assets/2nd_Page_e4ba3e4a-834b-47a3-b911-eb88906b3092.jpg'
    ],
    description: 'Signature silk collection with exclusive designs. Premium quality for special occasions.',
    details: {
      fabric: 'Pure Silk',
      pieces: '3 Piece',
      shirt: 'Heavy Embroidered - 2.5m',
      dupatta: 'Silk Dupatta - 2.5m',
      trouser: 'Raw Silk - 2.5m',
      weight: '1.6 kg'
    },
    colors: ['Gold', 'Silver', 'Bronze'],
    rating: 4.9,
    reviews: 56,
    inStock: true
  }
];

const COLLECTIONS = [
  {
    id: 'lawn',
    name: 'Lawn Collection',
    tagline: 'Summer Elegance',
    description: 'Breathable, lightweight fabrics perfect for Pakistani summers. Vibrant prints and delicate embroidery.',
    image: 'assets/banner_7ff60fe9-c789-4dcf-afce-f0fab8e21f10.jpg',
    productCount: 45
  },
  {
    id: 'cotton',
    name: 'Cotton Collection',
    tagline: 'Everyday Comfort',
    description: 'Pure cotton suits for daily elegance. Comfortable, durable, and stylish.',
    image: 'assets/8001_X_4501_printkari.jpg',
    productCount: 38
  },
  {
    id: 'linen',
    name: 'Linen Collection',
    tagline: 'Winter Warmth',
    description: 'Premium linen suits for cooler months. Sophisticated designs with warm fabrics.',
    image: 'assets/banner_2c9b9ad3-42ce-41e9-bb24-16d42c04fbda.jpg',
    productCount: 25
  },
  {
    id: 'chiffon',
    name: 'Chiffon Collection',
    tagline: 'Festive Glamour',
    description: 'Elegant chiffon suits for special occasions. Heavy embroidery and luxurious finishes.',
    image: 'assets/Festive_Edit_13f455d4-2482-4fb9-a3f3-d6d675d1231c.jpg',
    productCount: 20
  },
  {
    id: 'silk',
    name: 'Silk Collection',
    tagline: 'Royal Heritage',
    description: 'Handcrafted silk masterpieces. Traditional Pakistani craftsmanship meets modern design.',
    image: 'assets/Tashkent_1_333457cc-b34b-4b21-a231-21963ac0fbfc.jpg',
    productCount: 15
  }
];

if (typeof module !== 'undefined') {
  module.exports = { PRODUCTS, COLLECTIONS };
}
