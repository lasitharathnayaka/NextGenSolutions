export type ProductCondition = 'Brand New' | 'Used - Grade A' | 'Used - Grade B';
export type ProductCategory =
  | 'Laptops'
  | 'Desktops'
  | 'RAM'
  | 'RAM - Brand New'
  | 'RAM - Used'
  | 'SSD / Storage'
  | 'Motherboard - Intel'
  | 'Motherboard - AMD'
  | 'Processors'
  | 'Power Supply & UPS'
  | 'Cooling & Lighting'
  | 'Casings'
  | 'Keyboard & Mouse'
  | 'Speakers & Headsets';
export type ProductBrand = 'Dell' | 'Lenovo' | 'HP' | 'ASUS' | 'Samsung' | 'Kingston';
export type RamCapacity = '16GB' | '32GB' | '64GB';

export interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  condition: ProductCondition;
  conditionLabel: string;
  conditionRank: number; // 1 = Brand New, 2 = Grade A, 3 = Grade B
  category: ProductCategory;
  brand: ProductBrand;
  ramCapacity?: RamCapacity;
  specs: string[];
  warranty: string;
  warrantyTone: 'official' | 'seller';
  price: number;
  inStock?: boolean;
  image: string;
}

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'dell-xps-15-9530',
    sku: 'NGS-8842',
    name: 'Dell XPS 15 9530 Creator Edition',
    condition: 'Brand New',
    conditionLabel: 'Brand New',
    conditionRank: 1,
    category: 'Laptops',
    brand: 'Dell',
    ramCapacity: '16GB',
    specs: ['16GB DDR5', '512GB NVMe', 'RTX 4060'],
    warranty: '1 Yr Official Warranty',
    warrantyTone: 'official',
    price: 449000,
    image: '/images/dell-xps-15.jpg',
  },
  {
    id: 'lenovo-thinkpad-x1-carbon',
    sku: 'NGS-4412',
    name: 'Lenovo ThinkPad X1 Carbon Gen 11',
    condition: 'Used - Grade A',
    conditionLabel: 'Used - Grade A (92% Batt)',
    conditionRank: 2,
    category: 'Laptops',
    brand: 'Lenovo',
    ramCapacity: '32GB',
    specs: ['32GB LPDDR5', '1TB NVMe'],
    warranty: '6 Mo Seller Warranty',
    warrantyTone: 'seller',
    price: 269000,
    image: '/images/thinkpad-x1.jpg',
  },
  {
    id: 'hp-omen-45l-gaming',
    sku: 'NGS-9011',
    name: 'HP Omen 45L Gaming Workstation',
    condition: 'Brand New',
    conditionLabel: 'Brand New',
    conditionRank: 1,
    category: 'Desktops',
    brand: 'HP',
    ramCapacity: '32GB',
    specs: ['32GB DDR5', '2TB NVMe', 'RTX 4080'],
    warranty: '2 Yr Official Warranty',
    warrantyTone: 'official',
    price: 749000,
    image: '/images/hp-omen-45l.jpg',
  },
  {
    id: 'dell-latitude-7430',
    sku: 'NGS-2231',
    name: 'Dell Latitude 7430 Business UltraBook',
    condition: 'Used - Grade A',
    conditionLabel: 'Used - Grade A (95% Batt)',
    conditionRank: 2,
    category: 'Laptops',
    brand: 'Dell',
    ramCapacity: '16GB',
    specs: ['16GB RAM', '512GB NVMe'],
    warranty: '6 Mo Seller Warranty',
    warrantyTone: 'seller',
    price: 195000,
    image: '/images/dell-latitude-7430.jpg',
  },
  {
    id: 'kingston-fury-beast-32gb',
    sku: 'NGS-8810',
    name: 'Kingston Fury Beast 32GB DDR5 Kit',
    condition: 'Brand New',
    conditionLabel: 'Brand New',
    conditionRank: 1,
    category: 'RAM',
    brand: 'Kingston',
    ramCapacity: '32GB',
    specs: ['32GB Kit (2×16)', '5600MHz'],
    warranty: 'Lifetime Warranty',
    warrantyTone: 'official',
    price: 38500,
    image: '/images/kingston-fury-ram.jpg',
  },
  {
    id: 'asus-rog-zephyrus-g14',
    sku: 'NGS-1109',
    name: 'ASUS ROG Zephyrus G14',
    condition: 'Used - Grade B',
    conditionLabel: 'Used - Grade B (84% Batt)',
    conditionRank: 3,
    category: 'Laptops',
    brand: 'ASUS',
    ramCapacity: '16GB',
    specs: ['16GB DDR4', '1TB NVMe'],
    warranty: '3 Mo Seller Warranty',
    warrantyTone: 'seller',
    price: 239000,
    image: '/images/asus-rog-g14.jpg',
  },
  {
    id: 'nextgen-titan-x-pro-rig',
    sku: 'NGS-9940',
    name: 'NextGen Titan X Pro Workstation',
    condition: 'Brand New',
    conditionLabel: 'Brand New',
    conditionRank: 1,
    category: 'Desktops',
    brand: 'HP',
    ramCapacity: '64GB',
    specs: ['64GB DDR5 ECC', '2TB Gen5 NVMe', 'RTX 4090'],
    warranty: '3 Yr Official Warranty',
    warrantyTone: 'official',
    price: 989000,
    image: '/images/titan-x-pro.jpg',
  },
  {
    id: 'samsung-990-pro-2tb',
    sku: 'NGS-7721',
    name: 'Samsung 990 PRO 2TB PCIe Gen4 NVMe',
    condition: 'Brand New',
    conditionLabel: 'Brand New',
    conditionRank: 1,
    category: 'SSD / Storage',
    brand: 'Samsung',
    specs: ['7450 MB/s Read', '2TB M.2 2280', 'Heatsink'],
    warranty: '5 Yr Official Warranty',
    warrantyTone: 'official',
    price: 56500,
    image: '/images/quantum-nvme.jpg',
  },
  {
    id: 'dell-precision-5680',
    sku: 'NGS-6510',
    name: 'Dell Precision 5680 Mobile Workstation',
    condition: 'Used - Grade A',
    conditionLabel: 'Used - Grade A (94% Batt)',
    conditionRank: 2,
    category: 'Laptops',
    brand: 'Dell',
    ramCapacity: '64GB',
    specs: ['64GB LPDDR5', '2TB NVMe', 'RTX 3500 Ada'],
    warranty: '1 Yr Seller Warranty',
    warrantyTone: 'seller',
    price: 599000,
    image: '/images/apex-ultrabook.jpg',
  },
  {
    id: 'samsung-galaxy-book4-pro',
    sku: 'NGS-5318',
    name: 'Samsung Galaxy Book4 Pro 16',
    condition: 'Used - Grade A',
    conditionLabel: 'Used - Grade A (96% Batt)',
    conditionRank: 2,
    category: 'Laptops',
    brand: 'Samsung',
    ramCapacity: '16GB',
    specs: ['16GB LPDDR5X', '1TB NVMe', 'AMOLED 3K'],
    warranty: '6 Mo Seller Warranty',
    warrantyTone: 'seller',
    price: 345000,
    image: '/images/dell-latitude-7430.jpg',
  },
  {
    id: 'lenovo-thinkstation-p3',
    sku: 'NGS-4022',
    name: 'Lenovo ThinkStation P3 Tower',
    condition: 'Used - Grade B',
    conditionLabel: 'Used - Grade B (Tested)',
    conditionRank: 3,
    category: 'Desktops',
    brand: 'Lenovo',
    ramCapacity: '32GB',
    specs: ['32GB DDR5', '1TB NVMe', 'RTX A2000'],
    warranty: '6 Mo Seller Warranty',
    warrantyTone: 'seller',
    price: 329000,
    image: '/images/hp-omen-45l.jpg',
  },
  {
    id: 'asus-proart-studiobook-16',
    sku: 'NGS-3190',
    name: 'ASUS ProArt Studiobook 16 OLED',
    condition: 'Brand New',
    conditionLabel: 'Brand New',
    conditionRank: 1,
    category: 'Laptops',
    brand: 'ASUS',
    ramCapacity: '64GB',
    specs: ['64GB DDR5', '2TB NVMe', 'RTX 4070'],
    warranty: '2 Yr Official Warranty',
    warrantyTone: 'official',
    price: 689000,
    image: '/images/dell-xps-15.jpg',
  },
];
