export type CategoryId = 'dress-hooks' | 'hook-and-eye' | 'dress-eye' | 'tailoring-tape';
export type Material = 'Iron' | 'Steel' | 'Brass';

export interface Product {
  id: number;
  sku: string;
  name: string;
  category: CategoryId;
  material?: Material;
  price?: number;
  image: string;
  whatsappUrl: string;
}

const WA_PHONE = '%2B918047644107';

function wa(name: string): string {
  return `https://api.whatsapp.com/send/?phone=${WA_PHONE}&text=${encodeURIComponent(`Hi, I'm interested in ordering: ${name}`)}&type=phone_number&app_absent=0`;
}

export const PRODUCTS: Product[] = [
  // Dress Hooks — Iron
  { id: 1446, sku: 'DH-IR-01', name: 'Dollar Indent',       category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449389657/ZF/BX/IV/8879716/dollar-spring-hooks-500x500.jpg',          whatsappUrl: wa('Dollar Indent (DH-IR-01)') },
  { id: 1447, sku: 'DH-IR-02', name: 'Dollar Spring',       category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449389657/ZF/BX/IV/8879716/dollar-spring-hooks-500x500.jpg',          whatsappUrl: wa('Dollar Spring (DH-IR-02)') },
  { id: 1448, sku: 'DH-IR-03', name: 'Kissan 300',          category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449391684/CN/HL/QL/8879716/kissan-300-dress-hooks-500x500.jpg',         whatsappUrl: wa('Kissan 300 (DH-IR-03)') },
  { id: 1449, sku: 'DH-IR-04', name: 'Kissan 300 (W)',      category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449391684/CN/HL/QL/8879716/kissan-300-dress-hooks-500x500.jpg',         whatsappUrl: wa('Kissan 300 (W) (DH-IR-04)') },
  { id: 1450, sku: 'DH-IR-05', name: 'Kissan 500',          category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449387294/BG/RX/DC/8879716/kissan-500-dress-hooks-500x500.jpg',         whatsappUrl: wa('Kissan 500 (DH-IR-05)') },
  { id: 1451, sku: 'DH-IR-06', name: 'Kissan 500 Jumbo',    category: 'dress-hooks', material: 'Iron', price: 60,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449387294/BG/RX/DC/8879716/kissan-500-dress-hooks-500x500.jpg',         whatsappUrl: wa('Kissan 500 Jumbo (DH-IR-06)') },
  { id: 1452, sku: 'DH-IR-07', name: 'Kissan Red Blue',     category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449394192/JJ/BO/DN/8879716/kissan-red-blue-dress-hooks-500x500.jpg',    whatsappUrl: wa('Kissan Red Blue (DH-IR-07)') },
  { id: 1453, sku: 'DH-IR-08', name: 'Kissan Spring',       category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449396228/YT/CD/GQ/8879716/kissan-spring-dress-hooks-500x500.jpg',      whatsappUrl: wa('Kissan Spring (DH-IR-08)') },
  { id: 1454, sku: 'DH-IR-09', name: 'Kissan Super Deluxe', category: 'dress-hooks', material: 'Iron', price: 60,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449402301/XU/RA/WJ/8879716/kissan-super-deluxe-dress-hook-500x500.jpg', whatsappUrl: wa('Kissan Super Deluxe (DH-IR-09)') },
  { id: 1455, sku: 'DH-IR-10', name: 'Noorie Zinc',         category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/448643811/JL/MX/LK/8879716/noorie-dress-hooks-500x500.jpg',            whatsappUrl: wa('Noorie Zinc (DH-IR-10)') },
  { id: 1456, sku: 'DH-IR-11', name: 'Padan Gold White',    category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449399604/KY/AF/EI/8879716/padam-gold-dress-hooks-500x500.jpg',         whatsappUrl: wa('Padan Gold White (DH-IR-11)') },
  { id: 1457, sku: 'DH-IR-12', name: 'Padan Gold Golden',   category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449399604/KY/AF/EI/8879716/padam-gold-dress-hooks-500x500.jpg',         whatsappUrl: wa('Padan Gold Golden (DH-IR-12)') },
  { id: 1458, sku: 'DH-IR-13', name: 'Rocket Hook',         category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449400156/KI/FC/NE/8879716/rocket-dress-hooks-500x500.jpg',            whatsappUrl: wa('Rocket Hook (DH-IR-13)') },
  { id: 1459, sku: 'DH-IR-14', name: 'Payal 75 (W)',        category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449398174/YA/HG/LC/8879716/paayal-75-deluxe-dress-hooks-500x500.jpg',  whatsappUrl: wa('Payal 75 (W) (DH-IR-14)') },
  { id: 1460, sku: 'DH-IR-15', name: 'Payal 75 (G)',        category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449398174/YA/HG/LC/8879716/paayal-75-deluxe-dress-hooks-500x500.jpg',  whatsappUrl: wa('Payal 75 (G) (DH-IR-15)') },
  { id: 1461, sku: 'DH-IR-16', name: 'Payal 75 Spring',     category: 'dress-hooks', material: 'Iron', price: 50,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449398174/YA/HG/LC/8879716/paayal-75-deluxe-dress-hooks-500x500.jpg',  whatsappUrl: wa('Payal 75 Spring (DH-IR-16)') },
  { id: 1518, sku: 'DH-IR-17', name: 'Noorie Black',        category: 'dress-hooks', material: 'Iron', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/448643811/JL/MX/LK/8879716/noorie-dress-hooks-500x500.jpg',            whatsappUrl: wa('Noorie Black (DH-IR-17)') },

  // Dress Hooks — Steel
  { id: 1465, sku: 'DH-ST-01', name: 'Dollar Red SW (100)',      category: 'dress-hooks', material: 'Steel', price: 80, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449389657/ZF/BX/IV/8879716/dollar-spring-hooks-500x500.jpg',             whatsappUrl: wa('Dollar Red (80) SW (100) (DH-ST-01)') },
  { id: 1466, sku: 'DH-ST-02', name: 'Dollar Red SG (100)',      category: 'dress-hooks', material: 'Steel', price: 80, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg',               whatsappUrl: wa('Dollar Red (80) SG (100) (DH-ST-02)') },
  { id: 1467, sku: 'DH-ST-03', name: 'Hollywood SW (100)',       category: 'dress-hooks', material: 'Steel', price: 80, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449397167/WY/BO/WF/8879716/kissan-stainless-steel-dress-hook-500x500.jpg', whatsappUrl: wa('Hollywood (SW) (100) (DH-ST-03)') },
  { id: 1468, sku: 'DH-ST-04', name: 'Hollywood SG (100)',       category: 'dress-hooks', material: 'Steel', price: 80, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg',               whatsappUrl: wa('Hollywood (SG) (100) (DH-ST-04)') },
  { id: 1469, sku: 'DH-ST-05', name: 'Kissan 300 SG (70)',       category: 'dress-hooks', material: 'Steel', price: 80, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg',               whatsappUrl: wa('Kissan 300 (75) SG (70) (DH-ST-05)') },
  { id: 1470, sku: 'DH-ST-06', name: 'Kissan SS',                category: 'dress-hooks', material: 'Steel', price: 80, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449397167/WY/BO/WF/8879716/kissan-stainless-steel-dress-hook-500x500.jpg', whatsappUrl: wa('Kissan SS (DH-ST-06)') },
  { id: 1471, sku: 'DH-ST-07', name: 'Kissan SS Extra Strong',   category: 'dress-hooks', material: 'Steel', price: 90, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449397167/WY/BO/WF/8879716/kissan-stainless-steel-dress-hook-500x500.jpg', whatsappUrl: wa('Kissan SS Extra Strong (DH-ST-07)') },
  { id: 1472, sku: 'DH-ST-08', name: 'Kissan SS Golden',         category: 'dress-hooks', material: 'Steel', price: 80, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg',               whatsappUrl: wa('Kissan SS Golden (DH-ST-08)') },
  { id: 1473, sku: 'DH-ST-09', name: 'Kissan SSG Extra Strong',  category: 'dress-hooks', material: 'Steel', price: 90, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg',               whatsappUrl: wa('Kissan SSG Extra Strong (DH-ST-09)') },
  { id: 1474, sku: 'DH-ST-10', name: 'Payal 200 SS',             category: 'dress-hooks', material: 'Steel', price: 80, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449398970/ZE/OV/HX/8879716/paayal-200-dress-hooks-500x500.jpg',          whatsappUrl: wa('Payal 200 SS (DH-ST-10)') },
  { id: 1519, sku: 'DH-ST-11', name: 'Gold Coin SN',             category: 'dress-hooks', material: 'Steel', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449397167/WY/BO/WF/8879716/kissan-stainless-steel-dress-hook-500x500.jpg', whatsappUrl: wa('Gold Coin SN (DH-ST-11)') },

  // Dress Hooks — Brass
  { id: 1508, sku: 'DH-BR-01', name: 'Kissan 300 (BW)',      category: 'dress-hooks', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2025/5/512274846/TH/DZ/LO/8879716/brass-dress-hooks-500x500.jpg',              whatsappUrl: wa('Kissan 300 (BW) (DH-BR-01)') },
  { id: 1509, sku: 'DH-BR-02', name: 'Kissan 300 (BG)',      category: 'dress-hooks', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2025/5/512274846/TH/DZ/LO/8879716/brass-dress-hooks-500x500.jpg',              whatsappUrl: wa('Kissan 300 (BG) (DH-BR-02)') },
  { id: 1510, sku: 'DH-BR-03', name: 'Payal 200 (BG)',       category: 'dress-hooks', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449398970/ZE/OV/HX/8879716/paayal-200-dress-hooks-500x500.jpg',         whatsappUrl: wa('Payal 200 (BG) (75) (DH-BR-03)') },
  { id: 1511, sku: 'DH-BR-04', name: 'Dollar Blue (BG)',     category: 'dress-hooks', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449390492/RU/CP/FS/8879716/dollar-brass-hooks-500x500.jpg',             whatsappUrl: wa('Dollar Blue (BG) (DH-BR-04)') },
  { id: 1512, sku: 'DH-BR-05', name: 'Dollar Red (BG)',      category: 'dress-hooks', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449390492/RU/CP/FS/8879716/dollar-brass-hooks-500x500.jpg',             whatsappUrl: wa('Dollar Red (BG) (100) (DH-BR-05)') },
  { id: 1513, sku: 'DH-BR-06', name: 'Gold Coin (BG)',       category: 'dress-hooks', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2023/7/325124143/VI/ZW/MJ/163721280/gold-coin-brass-blouse-hook-500x500.jpg', whatsappUrl: wa('Gold Coin (BG) (DH-BR-06)') },
  { id: 1514, sku: 'DH-BR-07', name: 'Gold Coin (BS)',       category: 'dress-hooks', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2023/7/325124143/VI/ZW/MJ/163721280/gold-coin-brass-blouse-hook-500x500.jpg', whatsappUrl: wa('Gold Coin (BS) (DH-BR-07)') },
  { id: 1515, sku: 'DH-BR-08', name: 'Dollar Blue (BS)',     category: 'dress-hooks', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449390492/RU/CP/FS/8879716/dollar-brass-hooks-500x500.jpg',             whatsappUrl: wa('Dollar Blue (BS) (DH-BR-08)') },
  { id: 1516, sku: 'DH-BR-09', name: 'Kissan Deluxe (BG)',  category: 'dress-hooks', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2025/5/512274846/TH/DZ/LO/8879716/brass-dress-hooks-500x500.jpg',              whatsappUrl: wa('Kissan Deluxe (BG) (DH-BR-09)') },

  // Hook & Eye — Iron
  { id: 1462, sku: 'HE-IR-01', name: 'Noorie Hook & Eye', category: 'hook-and-eye', material: 'Iron', price: 60, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/448643811/JL/MX/LK/8879716/noorie-dress-hooks-500x500.jpg',          whatsappUrl: wa('Noorie Hook & Eye (HE-IR-01)') },
  { id: 1463, sku: 'HE-IR-02', name: 'Rocket Hook & Eye', category: 'hook-and-eye', material: 'Iron', price: 60, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449400900/YI/AM/YC/8879716/rocket-eye-dress-hooks-500x500.jpg',    whatsappUrl: wa('Rocket Hook & Eye (HE-IR-02)') },
  { id: 1464, sku: 'HE-IR-03', name: 'Zee Hook & Eye',   category: 'hook-and-eye', material: 'Iron', price: 60, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449400900/YI/AM/YC/8879716/rocket-eye-dress-hooks-500x500.jpg',    whatsappUrl: wa('Zee Hook & Eye (HE-IR-03)') },

  // Hook & Eye — Steel
  { id: 1475, sku: 'HE-ST-01', name: 'Dollar SN Hook & Eye',    category: 'hook-and-eye', material: 'Steel', price: 90, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg', whatsappUrl: wa('Dollar (SN) Hook & Eye (HE-ST-01)') },
  { id: 1506, sku: 'HE-ST-02', name: 'Dollar SG Hook & Eye',    category: 'hook-and-eye', material: 'Steel', price: 90, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg', whatsappUrl: wa('Dollar (SG) Hook & Eye (HE-ST-02)') },
  { id: 1507, sku: 'HE-ST-03', name: 'Kissan SS Hook & Eye',    category: 'hook-and-eye', material: 'Steel', price: 90, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg', whatsappUrl: wa('Kissan SS Hook & Eye (HE-ST-03)') },

  // Hook & Eye — Brass
  { id: 1517, sku: 'HE-BR-01', name: 'Dollar Red Hook & Eye', category: 'hook-and-eye', material: 'Brass', price: 120, image: 'https://5.imimg.com/data5/SELLER/Default/2024/3/396966581/FI/EJ/VC/8879716/brass-hook-and-eye-500x500.jpg', whatsappUrl: wa('Dollar Red Hook & Eye (HE-BR-01)') },

  // Dress Eye — Iron
  { id: 1520, sku: 'DE-IR-01', name: 'Seema Eye',       category: 'dress-eye', material: 'Iron', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449401480/JQ/ML/OB/8879716/seema-safety-eye-dress-hooks-500x500.jpg', whatsappUrl: wa('Seema Eye (DE-IR-01)') },
  { id: 1521, sku: 'DE-IR-02', name: 'Kissan Square Eye', category: 'dress-eye', material: 'Iron', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg',          whatsappUrl: wa('Kissan Square Eye (DE-IR-02)') },
  { id: 1522, sku: 'DE-IR-03', name: 'Payal 75 Eye',    category: 'dress-eye', material: 'Iron', price: 75,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449398174/YA/HG/LC/8879716/paayal-75-deluxe-dress-hooks-500x500.jpg', whatsappUrl: wa('Payal 75 Eye (DE-IR-03)') },

  // Dress Eye — Steel
  { id: 1523, sku: 'DE-ST-01', name: 'Kissan SS Eye', category: 'dress-eye', material: 'Steel', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449392915/LI/DD/KG/8879716/kissan-eye-hooks-500x500.jpg', whatsappUrl: wa('Kissan SS Eye (DE-ST-01)') },

  // Dress Eye — Brass
  { id: 1524, sku: 'DE-BR-01', name: 'Gold Coin Eye BG',  category: 'dress-eye', material: 'Brass', price: 70,  image: 'https://5.imimg.com/data5/SELLER/Default/2023/7/325124143/VI/ZW/MJ/163721280/gold-coin-brass-blouse-hook-500x500.jpg', whatsappUrl: wa('Gold Coin Eye BG (DE-BR-01)') },
  { id: 1525, sku: 'DE-BR-02', name: 'Dollar Blue Eye BG', category: 'dress-eye', material: 'Brass', price: 70,  image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/449390492/RU/CP/FS/8879716/dollar-brass-hooks-500x500.jpg',              whatsappUrl: wa('Dollar Blue Eye BG (DE-BR-02)') },
  { id: 1526, sku: 'DE-BR-03', name: 'Dollar Red Eye BG',  category: 'dress-eye', material: 'Brass', price: 100, image: 'https://5.imimg.com/data5/SELLER/Default/2024/3/396966581/FI/EJ/VC/8879716/brass-hook-and-eye-500x500.jpg',             whatsappUrl: wa('Dollar Red Eye BG (DE-BR-03)') },

  // Tailoring Tape
  { id: 1527, sku: 'TT-BX-01', name: 'Kissan Tape Green', category: 'tailoring-tape', image: 'https://measuringtape.in/wp-content/uploads/2025/11/Copy-of-MeasuringTapeWelden1545Green_1-1.png', whatsappUrl: wa('Kissan Tape Green (TT-BX-01)') },
  { id: 1528, sku: 'TT-BX-02', name: 'Kissan Tape 1545',  category: 'tailoring-tape', image: 'https://measuringtape.in/wp-content/uploads/2025/11/Welden-1525.png',                                whatsappUrl: wa('Kissan Tape 1545 (TT-BX-02)') },
  { id: 1529, sku: 'TT-BX-03', name: 'Welden Green',       category: 'tailoring-tape', image: 'https://measuringtape.in/wp-content/uploads/2025/11/Copy-of-MeasuringTapeWelden1545Green_1-1.png', whatsappUrl: wa('Welden Green (TT-BX-03)') },
  { id: 1530, sku: 'TT-BX-04', name: 'Guideline',          category: 'tailoring-tape', image: 'https://measuringtape.in/wp-content/uploads/2025/11/Guide-Line.png',                                 whatsappUrl: wa('Guideline (TT-BX-04)') },
  { id: 1531, sku: 'TT-BX-05', name: 'Cobby Blue',         category: 'tailoring-tape', image: 'https://measuringtape.in/wp-content/uploads/2025/11/Cobby.png',                                      whatsappUrl: wa('Cobby Blue (TT-BX-05)') },
  { id: 1532, sku: 'TT-CD-01', name: 'Welden 1525',        category: 'tailoring-tape', image: 'https://measuringtape.in/wp-content/uploads/2025/11/Welden-1525.png',                                whatsappUrl: wa('Welden 1525 (TT-CD-01)') },
  { id: 1533, sku: 'TT-CD-02', name: 'Welden 1575',        category: 'tailoring-tape', image: 'https://measuringtape.in/wp-content/uploads/2025/11/Welden-1575.png',                                whatsappUrl: wa('Welden 1575 (TT-CD-02)') },
  { id: 1534, sku: 'TT-SP-01', name: 'Welden 1 Pcs.',      category: 'tailoring-tape', image: 'https://measuringtape.in/wp-content/uploads/2025/11/Welden-1.png',                                   whatsappUrl: wa('Welden 1Pcs. (TT-SP-01)') },
];

export const CATEGORIES = [
  {
    id: 'dress-hooks' as CategoryId,
    name: 'Dress Hooks',
    icon: '🔗',
    description: 'Iron, Steel & Brass dress hooks for sarees, blouses, lehengas and more.',
    count: PRODUCTS.filter(p => p.category === 'dress-hooks').length,
  },
  {
    id: 'hook-and-eye' as CategoryId,
    name: 'Hook & Eye',
    icon: '🪝',
    description: 'Complete hook-and-eye sets for secure, clean garment closures.',
    count: PRODUCTS.filter(p => p.category === 'hook-and-eye').length,
  },
  {
    id: 'dress-eye' as CategoryId,
    name: 'Dress Eye',
    icon: '⭕',
    description: 'Standalone dress eyes in multiple finishes to match any fabric.',
    count: PRODUCTS.filter(p => p.category === 'dress-eye').length,
  },
  {
    id: 'tailoring-tape' as CategoryId,
    name: 'Tailoring Tape',
    icon: '📏',
    description: 'Precision measurement tapes trusted by tailors across India.',
    count: PRODUCTS.filter(p => p.category === 'tailoring-tape').length,
  },
];

export const WA_GENERAL = `https://api.whatsapp.com/send/?phone=${WA_PHONE}&text=${encodeURIComponent('Hi, I would like to know more about your products.')}&type=phone_number&app_absent=0`;
