import React, { useEffect, useState, useRef } from 'react';
import { Search, Filter, Plus, Barcode, Loader2 } from 'lucide-react';
import { MOCK_PRODUCTS, Product, Batch, CartItem } from '../data/mockData';
import { CartSidebar } from '../components/CartSidebar';
import { BatchSelectorModal } from '../components/BatchSelectorModal';
import { QuantityModal } from '../components/QuantityModal';
export function Sales() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  // Modal States
  const [isBatchModalOpen, setIsBatchModalOpen] = useState(false);
  const [isQuantityModalOpen, setIsQuantityModalOpen] = useState(false);
  // Selection States
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedBatch, setSelectedBatch] = useState<Batch | null>(null);
  const categories = [
  'All',
  'Beverages',
  'Dry Goods',
  'Fresh',
  'Household',
  'Snacks'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/products/all');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();

        // Mapping API response to the interface used in your UI
        const mappedProducts: Product[] = data.map((p: any) => ({
          productId: p.productId.toString(),
          name: p.productName,
          billName: p.productBillName,
          barcode: p.barcode,
          category: 'General', // Default since API doesn't provide category
          minStock: p.lowStock,
          unitType: p.unit, // Defaulting to Piece
          batches: p.batchDTOS.map((b: any) => ({
            batchId: b.batchId.toString(),
            batchNumber: b.batchNumber,
            stock: b.quantity, // API 'quantity' maps to UI 'stock'
            sellingPrice: b.sellingPrice,
            costPrice: b.costPrice,
            expireDate: b.expireDate
          }))
        }));

        setProducts(mappedProducts);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      product.name.toLowerCase().includes(q) ||
      (product.barcode && product.barcode.includes(q));
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  // Barcode scanner: pressing Enter with exactly one result triggers selection flow
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && filteredProducts.length === 1) {
      const product = filteredProducts[0];
      if (product.batches.reduce((s, b) => s + b.stock, 0) > 0) {
        handleProductSelect(product);
        setSearchQuery('');
      }
    }
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
      <span className="ml-2 text-slate-600 font-medium">Loading Inventory...</span>
    </div>
  );

  if (error) return (
    <div className="flex h-screen items-center justify-center text-red-500">
      Error: {error}
    </div>
  );
  
  // Step 1: User selects a product
  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    if (product.batches.length > 1) {
      setIsBatchModalOpen(true);
    } else if (product.batches.length === 1) {
      setSelectedBatch(product.batches[0]);
      setIsQuantityModalOpen(true);
    }
  };
  // Step 2: User selects a batch (if multiple)
  const handleBatchSelect = (product: Product, batch: Batch) => {
    setSelectedBatch(batch);
    setIsBatchModalOpen(false);
    // Small delay to allow modal transition
    setTimeout(() => setIsQuantityModalOpen(true), 100);
  };
  // Step 3: User confirms quantity -> Add to Cart
  const handleAddToCart = (quantity: number) => {
    if (!selectedProduct || !selectedBatch) return;
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
        item.productId === selectedProduct.productId &&
        item.batchId === selectedBatch.batchId
      );
      if (existing) {
        return prev.map((item) =>
        item.productId === selectedProduct.productId &&
        item.batchId === selectedBatch.batchId ?
        {
          ...item,
          quantity: item.quantity + quantity
        } :
        item
        );
      }
      return [
      ...prev,
      {
        productId: selectedProduct.productId,
        batchId: selectedBatch.batchId,
        name: selectedProduct.name,
        quantity: quantity,
        price: selectedBatch.sellingPrice,
        unitType: selectedProduct.unitType,
        batchNumber: selectedBatch.batchNumber
      }];

    });
    // Reset all states
    setIsQuantityModalOpen(false);
    setSelectedProduct(null);
    setSelectedBatch(null);
    setTimeout(focusSearch, 50);
  };
  const updateQuantity = (
  productId: string,
  batchId: string,
  delta: number) =>
  {
    setCart((prev) =>
    prev.map((item) => {
      if (item.productId === productId && item.batchId === batchId) {
        // Allow fractional updates for non-piece items? For now keep simple
        const newQty = Math.max(0.001, item.quantity + delta);
        return {
          ...item,
          quantity: parseFloat(newQty.toFixed(3))
        };
      }
      return item;
    })
    );
  };
  const removeItem = (productId: string, batchId: string) => {
    setCart((prev) =>
    prev.filter(
      (item) => !(item.productId === productId && item.batchId === batchId)
    )
    );
  };
  const clearCart = () => setCart([]);
  const processSale = () => {
    alert('Sale processed successfully!');
    clearCart();
  };
  const getUnitColor = (unit: string) => {
    switch (unit) {
      case 'Liquid':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Kg':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Piece':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const focusSearch = () => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-slate-50">
      {/* Main Content - Product Grid */}
      <div className="flex-1 p-6 mr-[37rem]">
        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative max-w-xl">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search by name or scan barcode..."
              className="block w-full pl-10 pr-10 py-3 border border-slate-300 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:text-sm shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              autoFocus />

            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Barcode className="h-4 w-4 text-slate-300" />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) =>
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${selectedCategory === cat ? 'bg-teal-600 text-white shadow-md ring-2 ring-teal-600 ring-offset-2' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'}`}>

                {cat}
              </button>
            )}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const totalStock = product.batches.reduce(
              (sum, b) => sum + b.stock,
              0
            );
            const minPrice = Math.min(
              ...product.batches.map((b) => b.sellingPrice)
            );
            const maxPrice = Math.max(
              ...product.batches.map((b) => b.sellingPrice)
            );
            const priceDisplay =
            minPrice === maxPrice ?
            `LKR ${minPrice}` :
            `LKR ${minPrice} - ${maxPrice}`;
            const isOutOfStock = totalStock === 0;
            return (
              <div
                key={product.productId}
                onClick={() => !isOutOfStock && handleProductSelect(product)}
                className={`group bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-200 
                  ${isOutOfStock ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-md hover:border-teal-300 cursor-pointer active:scale-[0.98]'}
                `}>

                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getUnitColor(product.unitType)}`}>

                      {product.unitType}
                    </span>
                    {product.batches.length > 1 &&
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">
                        {product.batches.length} Batches
                      </span>
                    }
                  </div>

                  <h3 className="font-bold text-slate-900 text-lg leading-tight mb-1 group-hover:text-teal-700 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-slate-500 mb-1">
                    {product.category}
                  </p>
                  {product.barcode &&
                  <p className="text-[10px] font-mono text-slate-400 mb-3 flex items-center gap-1">
                      <Barcode className="h-3 w-3" />
                      {product.barcode}
                    </p>
                  }

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">Price</p>
                      <p className="font-mono font-bold text-slate-900">
                        {priceDisplay}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500 mb-0.5">Stock</p>
                      <p
                        className={`font-bold ${totalStock <= product.minStock ? 'text-amber-600' : 'text-slate-700'}`}>

                        {totalStock}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-center items-center text-sm font-medium transition-colors ${isOutOfStock ? 'text-slate-400' : 'text-teal-700 group-hover:bg-teal-50'}`}>

                  {isOutOfStock ?
                  'Out of Stock' :

                  <span className="flex items-center gap-2">
                      <Plus className="h-4 w-4" /> Add to Cart
                    </span>
                  }
                </div>
              </div>);

          })}
        </div>
      </div>

      {/* Cart Sidebar */}
      <CartSidebar
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
        onProcessSale={processSale} />


      {/* Batch Selector Modal */}
      <BatchSelectorModal
        isOpen={isBatchModalOpen}
        onClose={() => setIsBatchModalOpen(false)}
        product={selectedProduct}
        onSelectBatch={handleBatchSelect} />


      {/* Quantity Input Modal */}
      <QuantityModal
        isOpen={isQuantityModalOpen}
        onClose={() => setIsQuantityModalOpen(false)}
        product={selectedProduct}
        batch={selectedBatch}
        onConfirm={handleAddToCart} />

    </div>);

}