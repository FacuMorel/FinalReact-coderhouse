// Datos mock de productos
export const products = [
  // NOTEBOOKS
  {
    id: '1',
    name: 'MacBook Pro 16" M3 Pro',
    description: 'Notebook de alto rendimiento con chip Apple M3 Pro, 16 pulgadas de pantalla Retina, 16GB RAM, 512GB SSD. Ideal para profesionales y creadores de contenido.',
    price: 999.99,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop',
    category: 'notebooks',
    stock: 15
  },
  {
    id: '2',
    name: 'Dell XPS 15',
    description: 'Notebook ultrabook con procesador Intel Core i7, pantalla OLED de 15.6", 16GB RAM, 1TB SSD. Diseño elegante y portátil.',
    price: 858.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop',
    category: 'notebooks',
    stock: 8
  },
  {
    id: '3',
    name: 'Lenovo ThinkPad X1 Carbon',
    description: 'Notebook empresarial ultradelgado con procesador Intel Core i5, 14", 8GB RAM, 256GB SSD. Durabilidad y confiabilidad para el trabajo.',
    price: 569.88,
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&h=600&fit=crop',
    category: 'notebooks',
    stock: 12
  },
  {
    id: '4',
    name: 'HP Spectre x360',
    description: 'Notebook 2-en-1 convertible con pantalla táctil de 13.5", procesador Intel Core i7, 16GB RAM, 512GB SSD. Versatilidad y potencia.',
    price: 853.20,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
    category: 'notebooks',
    stock: 6
  },
  {
    id: '5',
    name: 'ASUS ROG Zephyrus G15',
    description: 'Notebook gaming con AMD Ryzen 9, NVIDIA RTX 4070, pantalla de 15.6" 165Hz, 32GB RAM, 1TB SSD. Rendimiento extremo para gaming.',
    price: 789.45,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
    category: 'notebooks',
    stock: 4
  },

  // TABLETS
  {
    id: '6',
    name: 'iPad Pro 12.9" M2',
    description: 'Tablet profesional con chip Apple M2, pantalla Liquid Retina XDR de 12.9", 256GB almacenamiento. Compatible con Apple Pencil y Magic Keyboard.',
    price: 778,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop',
    category: 'tablets',
    stock: 20
  },
  {
    id: '7',
    name: 'Samsung Galaxy Tab S9 Ultra',
    description: 'Tablet Android de 14.6" con Snapdragon 8 Gen 2, 256GB, 12GB RAM. Pantalla AMOLED y S Pen incluido. Perfecta para productividad.',
    price: 300,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop',
    category: 'tablets',
    stock: 10
  },
  {
    id: '8',
    name: 'Microsoft Surface Pro 9',
    description: 'Tablet 2-en-1 con procesador Intel Core i7, pantalla de 13", 16GB RAM, 256GB SSD. Teclado y Surface Pen opcionales.',
    price: 800,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&h=600&fit=crop',
    category: 'tablets',
    stock: 7
  },
  {
    id: '9',
    name: 'iPad Air 11"',
    description: 'Tablet versátil con chip M2, pantalla Liquid Retina de 11", 128GB. Ligera y potente, ideal para estudiantes y profesionales.',
    price: 190,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop',
    category: 'tablets',
    stock: 18
  },
  {
    id: '10',
    name: 'Amazon Fire Max 11',
    description: 'Tablet económica de 11" con procesador octa-core, 64GB almacenamiento, 10 horas de batería. Perfecta para entretenimiento y lectura.',
    price: 279.99,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop',
    category: 'tablets',
    stock: 25
  },

  // SMARTPHONES
  {
    id: '11',
    name: 'iPhone 15 Pro Max',
    description: 'Smartphone flagship con chip A17 Pro, pantalla Super Retina XDR de 6.7", cámara de 48MP, 256GB. El mejor rendimiento de Apple.',
    price: 1.399,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=600&fit=crop',
    category: 'smartphones',
    stock: 30
  },
  {
    id: '12',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Smartphone Android premium con Snapdragon 8 Gen 3, pantalla Dynamic AMOLED de 6.8", cámara de 200MP, 256GB. S Pen incluido.',
        price: 993,
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=600&fit=crop',
    category: 'smartphones',
    stock: 22
  },
  {
    id: '13',
    name: 'Google Pixel 8 Pro',
    description: 'Smartphone con Tensor G3, pantalla de 6.7", cámara de 50MP con IA, 128GB. Software puro de Android y actualizaciones garantizadas.',
    price: 9990,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=600&fit=crop',
    category: 'smartphones',
    stock: 16
  },
  {
    id: '14',
    name: 'OnePlus 12',
    description: 'Smartphone con Snapdragon 8 Gen 3, pantalla AMOLED de 6.82" 120Hz, cámara Hasselblad de 50MP, 256GB. Carga rápida de 100W.',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=600&fit=crop',
    category: 'smartphones',
    stock: 14
  },
  {
    id: '15',
    name: 'Xiaomi 14 Pro',
    description: 'Smartphone con Snapdragon 8 Gen 3, pantalla LTPO AMOLED de 6.73", cámara Leica de 50MP, 512GB. Excelente relación calidad-precio.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=600&fit=crop',
    category: 'smartphones',
    stock: 12
  },
  {
    id: '16',
    name: 'iPhone 15',
    description: 'Smartphone con chip A16 Bionic, pantalla Super Retina XDR de 6.1", cámara de 48MP, 128GB. Diseño elegante con Dynamic Island.',
    price: 997,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=600&fit=crop',
    category: 'smartphones',
    stock: 28
  },

  // ACCESORIOS
  {
    id: '17',
    name: 'AirPods Pro 2',
    description: 'Auriculares inalámbricos con cancelación activa de ruido, cancelación adaptativa, modo Transparency, hasta 30 horas de batería con estuche.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&h=600&fit=crop',
    category: 'accesorios',
    stock: 40
  },
  {
    id: '18',
    name: 'Sony WH-1000XM5',
    description: 'Auriculares over-ear con cancelación de ruido líder en la industria, 30 horas de batería, calidad de sonido Hi-Res, touch controls.',
    price: 449,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop',
    category: 'accesorios',
    stock: 15
  },
  {
    id: '19',
    name: 'Apple Watch Series 9',
    description: 'Smartwatch con pantalla Always-On Retina, chip S9, GPS, resistente al agua, monitoreo de salud avanzado, hasta 18 horas de batería.',
    price: 499,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop',
    category: 'accesorios',
    stock: 25
  },
  {
    id: '20',
    name: 'Samsung Galaxy Watch 6',
    description: 'Smartwatch Android con pantalla AMOLED, monitor de salud avanzado, GPS, resistente al agua, batería de 2 días, diseño elegante.',
    price: 399,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop',
    category: 'accesorios',
    stock: 18
  },
  {
    id: '21',
    name: 'Logitech MX Master 3S',
    description: 'Mouse inalámbrico ergonómico con sensor de alta precisión, batería de 70 días, 7 botones programables, compatible con múltiples dispositivos.',
    price: 129,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=600&fit=crop',
    category: 'accesorios',
    stock: 35
  },
  {
    id: '22',
    name: 'Teclado Mecánico Keychron K8',
    description: 'Teclado mecánico inalámbrico con switches Gateron, retroiluminación RGB, diseño compacto, compatibilidad con macOS y Windows.',
    price: 89,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&h=600&fit=crop',
    category: 'accesorios',
    stock: 30
  },
  {
    id: '23',
    name: 'Cargador Inalámbrico MagSafe',
    description: 'Base de carga inalámbrica compatible con MagSafe, carga rápida de 15W, diseño elegante, compatible con iPhone y AirPods.',
    price: 49,
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&h=600&fit=crop',
    category: 'accesorios',
    stock: 50
  },
  {
    id: '24',
    name: 'Dock Thunderbolt 4',
    description: 'Hub USB-C con 3 puertos Thunderbolt 4, 2 puertos USB-A, salida HDMI, Ethernet, carga de hasta 96W. Perfecto para notebooks.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&h=600&fit=crop',
    category: 'accesorios',
    stock: 20
  }
];
