import { Product, Category } from '../types';

export const categories = [
  {
    id: 'textiles',
    name: 'Textiles',
    imageUrl: 'https://www.saiyuindia.com/en/dom_tour/IFD81/images/kimg_IFD81_2.jpg',
    description: 'A beautiful close-up of fabric textures.',
  },
  {
    id: 'paintings',
    name: 'Paintings',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-sySnrQhZ08isGRDnklQd1G17UwZc_R3W7Q&s',
    description: "A vibrant artist's palette and brush.",
  },
  {
    id: 'pottery',
    name: 'Pottery & Ceramics',
    imageUrl: 'https://img.freepik.com/premium-photo/use-traditional-handicrafts-such-as-pottery_670382-110218.jpg',
    description: 'Beautifully handcrafted clay pots and ceramics.',
  },
  {
    id: 'metalcrafts',
    name: 'Metal Crafts',
    imageUrl: 'https://assets.aboutamazon.com/dims4/default/71c6799/2147483647/strip/false/crop/1156x650+142+0/resize/1200x675!/quality/90/?url=https%3A%2F%2Famazon-blogs-brightspot.s3.amazonaws.com%2F2c%2F24%2F2e3b24cb40e7968934bd4fc547ae%2Fheader.jpg',
    description: 'Beautiful metallic artifacts with intricate designs.',
  },
  {
    id: 'woodworks',
    name: 'Woodworks',
    imageUrl:'https://static.vecteezy.com/system/resources/previews/049/333/051/non_2x/carpenter-carving-ornate-floral-design-in-wooden-plate-in-workshop-photo.jpg',
    description: 'Elegant wooden carvings and handcrafted pieces.',
  },
];

export const products = [
    // Woodworks
  {
    id: 'saharanpur-wood-carving',
    name: 'Saharanpur Wood Carving (Uttar Pradesh)',
    price: 3500,
    description: 'Exquisite handcrafted wooden furniture and carvings.',
    image: 'https://thumbs.dreamstime.com/b/intricately-carved-wooden-chair-woodworking-factory-showcasing-craftsmanship-furniture-production-artisans-work-338569517.jpg',
    category: 'woodworks',
  },
  {
    id: 'kadamba-woodcraft',
    name: 'Kadamba Woodcraft (Madhya Pradesh)',
    price: 4000,
    description: 'Delicate wood carvings from Kadamba wood.',
    image: 'https://www.holidaylandmark.com/india/madhyapradesh/images/art-and-craft/woodcarving/woodcarving.jpg',
    category: 'woodworks',
  },
  {
    id: 'channapatna-toys',
    name: 'Channapatna Wooden Toys (Karnataka)',
    price: 800,
    description: 'Brightly colored wooden toys made using traditional techniques.',
    image: 'https://mapacademy.io/wp-content/uploads/2023/11/channapatna-toys-1l.jpg',
    category: 'woodworks',
  },
  {
    id: 'shahabad-woodcraft',
    name: 'Shahabad Woodcraft (Karnataka)',
    price: 2500,
    description: 'Intricately carved wooden items and furniture.',
    image: 'https://thumbs.dreamstime.com/b/thai-fine-art-wood-craft-public-temple-isolated-white-use-multipurpose-32570713.jpg',
    category: 'woodworks',
  },
  {
    id: 'bamboo-furniture',
    name: 'Bamboo Furniture (Northeastern India)',
    price: 3000,
    description: 'Sustainable and eco-friendly bamboo furniture.',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371889893/QR/FF/AL/119394705/cane-sofa-500x500.jpeg',
    category: 'woodworks',
  },

  // Textiles
  {
    id: 'banarasi-silk-saree',
    name: 'Banarasi Silk Saree (Uttar Pradesh)',
    price: 25000,
    description: 'Luxurious silk sarees with intricate zari work.',
    image: 'https://www.indianvillez.com/cdn/shop/collections/4f6becaab5aa5ca1dc87438831311520.jpg?v=1705760038',
    category: 'textiles',
  },
  {
    id: 'bandhani-dupatta',
    name: 'Bandhani Dupatta (Rajasthan, Gujarat)',
    price: 1200,
    description: 'Vibrant tie-dye patterned dupatta.',
    image: 'https://cpimg.tistatic.com/05491148/b/4/Bandhani-Dupatta.jpeg',
    category: 'textiles',
  },
  {
    id: 'chikankari-kurta',
    name: 'Chikankari Kurta (Lucknow, Uttar Pradesh)',
    price: 3000,
    description: 'Delicate hand embroidery on lightweight fabrics.',
    image: 'https://5.imimg.com/data5/SELLER/Default/2023/9/348278892/HX/EO/ZQ/38690235/lucknow-chikankari-kurti.jpeg',
    category: 'textiles',
  },
  {
    id: 'kalamkari-stole',
    name: 'Kalamkari Stole (Andhra Pradesh)',
    price: 2500,
    description: 'Hand-painted or block-printed stole.',
    image: 'https://itokri.com/cdn/shop/files/0Q8A9791_ef336e12-6e1b-41ef-bbdc-ebb153413a35.jpg?v=1725438100&width=1445',
    category: 'textiles',
  },
  {
    id: 'pashmina-shawl',
    name: 'Pashmina Shawl (Jammu & Kashmir)',
    price: 10000,
    description: 'Warm handwoven shawls made from fine cashmere wool.',
    image: 'https://saleemfabrics.pk/cdn/shop/files/528_0014840d-5423-433c-a10d-7fa1b766466f.jpg?v=1721897272',
    category: 'textiles',
  },

  // Paintings
  {
    id: 'madhubani-painting',
    name: 'Madhubani Painting (Bihar)',
    price: 3500,
    description: 'Vibrant folk art depicting mythology.',
    image: 'https://dekorspace.com/cdn/shop/files/wallmantra-canvas-painting-beautiful-madhubani-painting-canvas-print-stretched-on-wood-bars-61-x-41cm-32042870079654_50ac1378-2461-4c63-a05c-02258e9855f7-1_1.jpg?v=1700903263',
    category: 'paintings',
  },
  {
    id: 'warli-painting',
    name: 'Warli Painting (Maharashtra)',
    price: 2500,
    description: 'Tribal art showcasing daily life.',
    image: 'https://harmonyarts.com/cdn/shop/products/APS403_3d361f22-6fdc-45a8-9ba4-b81ac08af727.jpg?v=1625556088',
    category: 'paintings',
  },
  {
    id: 'pattachitra-painting',
    name: 'Pattachitra Painting (Odisha, West Bengal)',
    price: 4000,
    description: 'Traditional scroll painting with intricate details.',
    image: 'https://d35l77wxi0xou3.cloudfront.net/opencart/image/catalog/2017/Madhubani%20Painting%2012.12.17/IMG_1555-600x600.jpg',
    category: 'paintings',
  },
  {
    id: 'miniature-painting',
    name: 'Miniature Painting (Rajasthan, Mughal)',
    price: 5000,
    description: 'Detailed paintings on historical themes.',
    image: 'https://advaitahandicrafts.com/cdn/shop/products/IMG_20210521_115242.jpg?v=1622652194&width=1445',
    category: 'paintings',
  },
  {
    id: 'tanjore-painting',
    name: 'Tanjore Painting (Tamil Nadu)',
    price: 6000,
    description: 'Paintings with gold leaf embellishments.',
    image: 'https://j3k5s6s3.rocketcdn.me/wp-content/uploads/2021/04/Tanjore-painting-Shobankumar-10.jpeg',
    category: 'paintings',
  },

  // Pottery
  {
    id: 'blue-pottery',
    name: 'Blue Pottery (Jaipur, Rajasthan)',
    price: 2500,
    description: 'Vivid blue handcrafted ceramic works.',
    image: 'https://d1yvcml1qpeqwy.cloudfront.net/stores/208/UMtrjML0.jpg',
    category: 'pottery',
  },
  {
    id: 'terracotta-pottery',
    name: 'Terracotta Pottery (West Bengal, Gujarat)',
    price: 3000,
    description: 'Earthy handmade clay pottery.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLgj9NPwrvEwZ2ZHaZqIa1Xpmtz8V57vlAKg&s',
    category: 'pottery',
  },
  {
    id: 'khurja-pottery',
    name: 'Khurja Pottery (Uttar Pradesh)',
    price: 3500,
    description: 'Handcrafted ceramic wares from Khurja.',
    image: 'https://www.gitagged.com/wp-content/uploads/2022/10/KHURJA-002-ETHNIC-FLOWER-POT-3.jpg',
    category: 'pottery',
  },
  {
    id: 'black-pottery',
    name: 'Black Pottery (Nizamabad, Uttar Pradesh)',
    price: 4500,
    description: 'Unique black-toned pottery.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_vCPCnv8NnVWeQ3Mnu2R0JoWLlMi7dQ0w0A&s',
    category: 'pottery',
  },
  {
    id: 'bishnupur-terracotta',
    name: 'Bishnupur Terracotta (West Bengal)',
    price: 5000,
    description: 'Exquisite terracotta sculptures.',
    image: 'https://bongoniketan.in/cdn/shop/files/BengalhandmadeterracottaartifactproductfromPanchmura_Bishnupur_Bankura_WestBengalbyBONGONIKETAN12_36e47071-ca55-4945-b3e6-b35165bd7788_300x300.jpg?v=1717744396',
    category: 'pottery',
  },

  // Metal Crafts
  {
    id: 'bidriware',
    name: 'Bidriware (Karnataka)',
    price: 5000,
    description: 'Silver inlay on black metal base.',
    image: 'https://miro.medium.com/v2/resize:fit:1400/1*tIVK1Z8MEhuuwvoPGEqyeg.jpeg',
    category: 'metalcrafts',
  },
  {
    id: 'dhokra-figurines',
    name: 'Dhokra Brass Figurines (West Bengal, Odisha)',
    price: 3500,
    description: 'Lost-wax casting brass figurines.',
    image: 'https://i0.wp.com/utkalikaodisha.com/wp-content/uploads/2024/03/23.jpg?fit=1500%2C1500&ssl=1',
    category: 'metalcrafts',
  },
  {
    id: 'brass-utensils',
    name: 'Brass Utensils (Uttar Pradesh, Madhya Pradesh)',
    price: 4000,
    description: 'Handcrafted traditional brass utensils.',
    image: 'https://cdn.shopify.com/s/files/1/0155/8131/files/2_1913d315-b20c-4d7f-99d5-35b6755e8403_480x_1_480x480.jpg?v=1680077336',
    category: 'metalcrafts',
  },
  {
    id: 'kansa-utensils',
    name: 'Kansa Utensils (Odisha, Chhattisgarh)',
    price: 4500,
    description: 'Utensils made of traditional bronze alloy.',
    image: 'https://ritikart.com/cdn/shop/products/original1.2746265.4.jpg?v=1586005500',
    category: 'metalcrafts',
  },
  {
    id: 'meenakari-jewelry',
    name: 'Meenakari Jewelry (Rajasthan)',
    price: 8000,
    description: 'Intricate enamel work on metal jewelry.',
    image: 'https://ie.cherrypick.city/cdn/shop/files/IMG20240105161622_large.jpg?v=1719532157',
    category: 'metalcrafts',
  },
];
export const getProductsByCategory = (categoryId: string) => {
  return products.filter((product) => product.category === categoryId);
};

export const getProductById = (productId: string) => {
  return products.find((product) => product.id === productId);
};