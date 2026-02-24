export type UnitType = 'Liquid' | 'Kg' | 'Piece';
export type BatchStatus = 'good' | 'expiring-soon' | 'critical';

export interface Batch {
  batchId: string;
  batchNumber: string;
  expiryDate: string;
  stock: number;
  costPrice: number;
  sellingPrice: number;
}

export interface Product {
  productId: string;
  name: string;
  description: string;
  billName: string;
  category: 'Beverages' | 'Dry Goods' | 'Fresh' | 'Household' | 'Snacks';
  unitType: UnitType;
  minStock: number;
  batches: Batch[];
  barcode?: string;
  image?: string; // Optional placeholder for UI
}

export interface CartItem {
  productId: string;
  batchId: string;
  name: string;
  quantity: number;
  price: number;
  unitType: UnitType;
  batchNumber: string;
}

export interface Customer {
  customerId: string;
  name: string;
  phone: string;
  address: string;
  totalCredit: number;
}

export interface CreditTransaction {
  transactionId: string;
  customerId: string;
  customerName: string;
  date: string;
  type: 'Credit' | 'Payment';
  amount: number;
  balance: number; // Balance after transaction
  description: string;
}

// Mock Data

export const MOCK_PRODUCTS: Product[] = [
{
  productId: 'p1',
  name: 'Coconut Oil',
  description: 'Coconut Oil',
  billName: 'Coconut Oil',
  barcode: '4890123456001',
  category: 'Household',
  unitType: 'Liquid',
  minStock: 10,
  batches: [
  {
    batchId: 'b1-1',
    batchNumber: 'CO-2023-A',
    expiryDate: '2024-12-01',
    stock: 15,
    costPrice: 450,
    sellingPrice: 600
  },
  {
    batchId: 'b1-2',
    batchNumber: 'CO-2023-B',
    expiryDate: '2025-06-15',
    stock: 25,
    costPrice: 480,
    sellingPrice: 650
  }
]

},
{
  productId: 'p2',
  name: 'Samba Rice',
  description: 'Samba Rice',
  billName: 'Samba Rice',
  barcode: '4890123456002',
  category: 'Dry Goods',
  unitType: 'Kg',
  minStock: 50,
  batches: [
  {
    batchId: 'b2-1',
    batchNumber: 'SR-001',
    expiryDate: '2024-08-20',
    stock: 12,
    costPrice: 180,
    sellingPrice: 220
  }]

},
{
  productId: 'p3',
  name: 'White Sugar',
  description: 'White Sugar',
  billName: 'White Sugar',
  barcode: '4890123456003',
  category: 'Dry Goods',
  unitType: 'Kg',
  minStock: 20,
  batches: [
  {
    batchId: 'b3-1',
    batchNumber: 'WS-102',
    expiryDate: '2025-01-10',
    stock: 45,
    costPrice: 200,
    sellingPrice: 260
  }]

},
{
  productId: 'p4',
  name: 'Mysore Dhal',
  description: 'Mysore Dhal',
  billName: 'Mysore Dhal',
  barcode: '4890123456004',
  category: 'Dry Goods',
  unitType: 'Kg',
  minStock: 15,
  batches: [
  {
    batchId: 'b4-1',
    batchNumber: 'MD-55',
    expiryDate: '2024-11-30',
    stock: 30,
    costPrice: 280,
    sellingPrice: 350
  }]

},
{
  productId: 'p5',
  name: 'Anchor Milk Powder',
  description: 'Anchor Milk Powder',
  billName: 'Anchor Milk Powder',
  barcode: '4890123456005',
  category: 'Beverages',
  unitType: 'Piece',
  minStock: 20,
  batches: [
  {
    batchId: 'b5-1',
    batchNumber: 'MP-400g',
    expiryDate: '2024-09-15',
    stock: 8,
    costPrice: 950,
    sellingPrice: 1150
  }]

},
{
  productId: 'p6',
  name: 'Sunlight Washing Powder',
  description: 'Sunlight Washing Powder',
  billName: 'Sunlight Washing Powder',
  barcode: '4890123456006',
  category: 'Household',
  unitType: 'Piece',
  minStock: 25,
  batches: [
  {
    batchId: 'b6-1',
    batchNumber: 'SWP-1kg',
    expiryDate: '2026-01-01',
    stock: 5,
    costPrice: 350,
    sellingPrice: 450
  }]

},
{
  productId: 'p7',
  name: 'Coconut Milk (Canned)',
  description: 'Coconut Milk (Canned)',
  billName: 'Coconut Milk (Canned)',
  barcode: '4890123456007',
  category: 'Household',
  unitType: 'Liquid',
  minStock: 10,
  batches: [
  {
    batchId: 'b7-1',
    batchNumber: 'CM-Can',
    expiryDate: '2024-10-10',
    stock: 18,
    costPrice: 220,
    sellingPrice: 300
  }]

},
{
  productId: 'p8',
  name: 'Watawala Tea',
  description: 'Watawala Tea',
  billName: 'Watawala Tea',
  barcode: '4890123456008',
  category: 'Beverages',
  unitType: 'Kg',
  minStock: 5,
  batches: [
  {
    batchId: 'b8-1',
    batchNumber: 'WT-500g',
    expiryDate: '2025-03-20',
    stock: 40,
    costPrice: 800,
    sellingPrice: 1050
  }]

},
{
  productId: 'p9',
  name: 'Munchee Super Cream',
  description: 'Munchee Super Cream',
  billName: 'Munchee Super Cream',
  barcode: '4890123456009',
  category: 'Snacks',
  unitType: 'Piece',
  minStock: 30,
  batches: [
  {
    batchId: 'b9-1',
    batchNumber: 'MSC-01',
    expiryDate: '2024-05-01',
    stock: 10,
    costPrice: 80,
    sellingPrice: 100
  },
  {
    batchId: 'b9-2',
    batchNumber: 'MSC-02',
    expiryDate: '2024-07-15',
    stock: 50,
    costPrice: 85,
    sellingPrice: 110
  }]

},
{
  productId: 'p10',
  name: 'Canned Sardines',
  description: 'Canned Sardines',
  billName: 'Canned Sardines',
  barcode: '4890123456010',
  category: 'Fresh',
  unitType: 'Piece',
  minStock: 12,
  batches: [
  {
    batchId: 'b10-1',
    batchNumber: 'CS-Small',
    expiryDate: '2025-12-31',
    stock: 24,
    costPrice: 300,
    sellingPrice: 420
  }]

},
{
  productId: 'p11',
  name: 'Wheat Flour',
  description: 'Wheat Flour',
  billName: 'Wheat Flour',
  barcode: '4890123456011',
  category: 'Dry Goods',
  unitType: 'Kg',
  minStock: 40,
  batches: [
  {
    batchId: 'b11-1',
    batchNumber: 'WF-Bulk',
    expiryDate: '2024-06-30',
    stock: 15,
    costPrice: 150,
    sellingPrice: 190
  }]

},
{
  productId: 'p12',
  name: 'Lifebuoy Soap',
  description: 'Lifebuoy Soap',
  billName: 'Lifebuoy Soap',
  barcode: '4890123456012',
  category: 'Household',
  unitType: 'Piece',
  minStock: 20,
  batches: [
  {
    batchId: 'b12-1',
    batchNumber: 'LS-Red',
    expiryDate: '2026-05-20',
    stock: 60,
    costPrice: 90,
    sellingPrice: 120
  }]

}];


export const MOCK_CUSTOMERS: Customer[] = [
{
  customerId: 'c1',
  name: 'Kamal Perera',
  phone: '077-1234567',
  address: '12 Temple Rd, Colombo',
  totalCredit: 5500
},
{
  customerId: 'c2',
  name: 'Nimali Silva',
  phone: '071-9876543',
  address: '45 Main St, Kandy',
  totalCredit: 1200
},
{
  customerId: 'c3',
  name: 'Sunil Fernando',
  phone: '075-5551234',
  address: '88 Beach Rd, Galle',
  totalCredit: 0
},
{
  customerId: 'c4',
  name: 'Rani Jayasinghe',
  phone: '076-2223333',
  address: '5 Flower Ln, Negombo',
  totalCredit: 8500
},
{
  customerId: 'c5',
  name: 'Ajith Kumar',
  phone: '072-4445555',
  address: '20 Hill St, Nuwara Eliya',
  totalCredit: 3400
}];


export const MOCK_TRANSACTIONS: CreditTransaction[] = [
{
  transactionId: 't1',
  customerId: 'c1',
  customerName: 'Kamal Perera',
  date: '2024-02-20',
  type: 'Credit',
  amount: 1500,
  balance: 5500,
  description: 'Purchase #INV-1001'
},
{
  transactionId: 't2',
  customerId: 'c1',
  customerName: 'Kamal Perera',
  date: '2024-02-15',
  type: 'Payment',
  amount: 2000,
  balance: 4000,
  description: 'Cash Payment'
},
{
  transactionId: 't3',
  customerId: 'c4',
  customerName: 'Rani Jayasinghe',
  date: '2024-02-21',
  type: 'Credit',
  amount: 3500,
  balance: 8500,
  description: 'Purchase #INV-1023'
},
{
  transactionId: 't4',
  customerId: 'c2',
  customerName: 'Nimali Silva',
  date: '2024-02-18',
  type: 'Credit',
  amount: 1200,
  balance: 1200,
  description: 'Purchase #INV-1015'
},
{
  transactionId: 't5',
  customerId: 'c5',
  customerName: 'Ajith Kumar',
  date: '2024-02-10',
  type: 'Credit',
  amount: 3400,
  balance: 3400,
  description: 'Purchase #INV-0980'
},
{
  transactionId: 't6',
  customerId: 'c1',
  customerName: 'Kamal Perera',
  date: '2024-02-01',
  type: 'Credit',
  amount: 6000,
  balance: 6000,
  description: 'Monthly Opening Balance'
},
{
  transactionId: 't7',
  customerId: 'c3',
  customerName: 'Sunil Fernando',
  date: '2024-02-19',
  type: 'Payment',
  amount: 1500,
  balance: 0,
  description: 'Full Settlement'
}];


export const getLowStockProducts = () => {
  return MOCK_PRODUCTS.flatMap((p) => {
    const totalStock = p.batches.reduce((sum, b) => sum + b.stock, 0);
    if (totalStock <= p.minStock) {
      return [
      { ...p, totalStock, status: totalStock === 0 ? 'Critical' : 'Low' }];

    }
    return [];
  });
};

export const getExpiringBatches = () => {
  const today = new Date();
  const thirtyDaysFromNow = new Date();
  thirtyDaysFromNow.setDate(today.getDate() + 30);

  const expiring: Array<{
    productName: string;
    batchNumber: string;
    expiryDate: string;
    daysLeft: number;
  }> = [];

  MOCK_PRODUCTS.forEach((p) => {
    p.batches.forEach((b) => {
      const expiry = new Date(b.expiryDate);
      const diffTime = expiry.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 90) {
        expiring.push({
          productName: p.name,
          batchNumber: b.batchNumber,
          expiryDate: b.expiryDate,
          daysLeft: diffDays
        });
      }
    });
  });

  return expiring.sort((a, b) => a.daysLeft - b.daysLeft);
};