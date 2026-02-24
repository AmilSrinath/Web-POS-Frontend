import React, { useEffect, useState } from 'react';
import {
  Search,
  Plus,
  AlertTriangle,
  Package,
  Calendar,
  Droplets,
  Scale,
  Edit,
  Trash2 } from
'lucide-react';
import { MOCK_PRODUCTS, getExpiringBatches, Product } from '../data/mockData';
import { ProductFormModal } from '../components/ProductFormModal';
import { BatchFormModal } from '../components/BatchFormModal';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';
export function Products() {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showBatchForm, setShowBatchForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editingBatchId, setEditingBatchId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'product' | 'batch'; id: string; name: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/api/products/all');
      if (!response.ok) throw new Error('Failed to fetch products');
      
      const data = await response.json();

      // 2. Map API Data to match your existing UI logic
      const mappedData = data.map((p: any) => ({
        productId: p.productId,
        name: p.productName, // Mapping productName -> name
        category: 'General', // Default since not in API
        unitType: p.unit,    // Default since not in API
        minStock: p.lowStock,
        batches: p.batchDTOS.map((b: any) => ({
          batchId: b.batchId,
          batchNumber: b.batchNumber,
          stock: b.quantity, // Mapping quantity -> stock
          costPrice: b.costPrice,
          sellingPrice: b.sellingPrice,
          expiryDate: b.expireDate || 'N/A',
        }))
      }));

      setProducts(mappedData);
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) return <div className="p-8 text-center">Loading inventory...</div>;
  if (error) return <div className="p-8 text-center text-red-500">Error: {error}</div>;

  const getUnitIcon = (type: string) => {
    switch (type) {
      case 'Liquid':
        return <Droplets className="w-3 h-3 mr-1" />;
      case 'Kg':
        return <Scale className="w-3 h-3 mr-1" />;
      default:
        return <div className="w-3 h-3 mr-1" />;
    }
  };
  const getUnitBadgeColor = (type: string) => {
    switch (type) {
      case 'Liquid':
        return 'bg-blue-100 text-blue-700';
      case 'Kg':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const handleSaveProduct = (productData: Partial<Product>) => {
    if (selectedProduct) {
      // Edit mode
      setProducts(products.map(p => p.productId === selectedProduct.productId ? { ...p, ...productData } : p));
    } else {
      // Add mode
      setProducts([...products, { ...productData, batches: [] } as Product]);
    }
    setSelectedProduct(null);
  };

  const handleSaveBatch = (batch: any) => {
    if (!selectedProduct) return;
    
    setProducts(products.map(p => {
      if (p.productId === selectedProduct.productId) {
        if (editingBatchId) {
          // Edit batch
          return {
            ...p,
            batches: p.batches.map(b => b.batchId === editingBatchId ? batch : b)
          };
        } else {
          // Add batch
          return {
            ...p,
            batches: [...p.batches, batch]
          };
        }
      }
      return p;
    }));
    setEditingBatchId(null);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter(p => p.productId !== productId));
  };

  const handleDeleteBatch = (batchId: string) => {
    if (!selectedProduct) return;
    setProducts(products.map(p => {
      if (p.productId === selectedProduct.productId) {
        return {
          ...p,
          batches: p.batches.filter(b => b.batchId !== batchId)
        };
      }
      return p;
    }));
  };

  const openProductForm = (product: Product | null) => {
    setSelectedProduct(product);
    setShowProductForm(true);
  };

  const openBatchForm = (product: Product, batchId: string | null = null) => {
    setSelectedProduct(product);
    setEditingBatchId(batchId);
    setShowBatchForm(true);
  };

  const openDeleteConfirm = (type: 'product' | 'batch', id: string, name: string) => {
    setDeleteTarget({ type, id, name });
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'product') {
      handleDeleteProduct(deleteTarget.id);
    } else if (deleteTarget.type === 'batch') {
      handleDeleteBatch(deleteTarget.id);
    }
  };
  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Inventory Management
          </h1>
          <p className="text-slate-500 mt-1">
            Manage products, stock levels, and batches
          </p>
        </div>
        <button onClick={() => openProductForm(null)} className="inline-flex items-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors">
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Search inventory..."
          className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)} />

      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => {
          const totalStock = product.batches.reduce(
            (sum, b) => sum + b.stock,
            0
          );
          const isLowStock = totalStock <= product.minStock;
          const isCriticalStock = totalStock <= product.minStock * 0.5;
          // Stock bar color logic
          let stockColorClass = 'bg-teal-500';
          let stockBgClass = 'bg-teal-50';
          let stockTextClass = 'text-teal-700';
          if (isCriticalStock) {
            stockColorClass = 'bg-red-500';
            stockBgClass = 'bg-red-50';
            stockTextClass = 'text-red-700';
          } else if (isLowStock) {
            stockColorClass = 'bg-amber-500';
            stockBgClass = 'bg-amber-50';
            stockTextClass = 'text-amber-700';
          }
          return (
            <div
              key={product.productId}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">

              <div className="p-5 flex flex-col h-full">
                {/* Header Section */}
                <div className="flex justify-between items-start mb-5">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 leading-tight">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                        {product.category}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getUnitBadgeColor(product.unitType)}`}>

                        {getUnitIcon(product.unitType)}
                        {product.unitType}
                      </span>
                    </div>
                  </div>
                  <div
                    className={`p-2 rounded-lg transition-all duration-300 ${isLowStock ? 'bg-amber-50 text-amber-600 animate-pulse ring-2 ring-amber-100' : 'bg-slate-50 text-slate-400'}`}>

                    {isLowStock ?
                    <AlertTriangle className="h-6 w-6" /> :

                    <Package className="h-6 w-6" />
                    }
                  </div>
                </div>

                {/* Stock Level Section */}
                <div className="mb-6">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-sm font-medium text-slate-500">
                      Total Stock
                    </span>
                    <div className="text-right">
                      <span className={`text-lg font-bold ${stockTextClass}`}>
                        {totalStock}
                      </span>
                      <span className="text-xs text-slate-400 ml-1 font-medium">
                        {product.unitType}
                      </span>
                    </div>
                  </div>

                  <div className="relative w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${stockColorClass}`}
                      style={{
                        width: `${Math.min(totalStock / (product.minStock * 3) * 100, 100)}%`
                      }}>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-1.5">
                    <span className="text-xs font-medium text-slate-400">
                      Min: {product.minStock}
                    </span>
                    {isLowStock &&
                    <span
                      className={`text-xs font-bold ${isCriticalStock ? 'text-red-600' : 'text-amber-600'}`}>

                        {isCriticalStock ? 'Critical Level' : 'Low Stock'}
                      </span>
                    }
                  </div>
                </div>

                {/* Batches Section */}
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-bold text-slate-800 flex items-center">
                      Batches
                      <span className="ml-2 bg-slate-100 text-slate-600 text-xs py-0.5 px-2 rounded-full">
                        {product.batches.length}
                      </span>
                    </span>
                  </div>

                  <div className="space-y-3">
                    {product.batches.map((batch) => {
                      const markup = Math.round(
                        (batch.sellingPrice - batch.costPrice) /
                        batch.costPrice *
                        100
                      );
                      const expiryDate = new Date(batch.expiryDate);
                      const today = new Date();
                      const diffTime = expiryDate.getTime() - today.getTime();
                      const daysLeft = Math.ceil(
                        diffTime / (1000 * 60 * 60 * 24)
                      );
                      let expiryBadge = null;
                      let isExpired = false;
                      if (daysLeft < 0) {
                        isExpired = true;
                        expiryBadge =
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700 border border-red-200">
                            Expired
                          </span>;

                      } else if (daysLeft <= 30) {
                        expiryBadge =
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700 border border-amber-200">
                            Exp: {batch.expiryDate}
                          </span>;

                      } else {
                        expiryBadge =
                        <span className="inline-flex items-center text-[10px] font-medium text-slate-400">
                            <Calendar className="w-3 h-3 mr-1" />
                            {batch.expiryDate}
                          </span>;

                      }
                      return (
                        <div
                          key={batch.batchId}
                          className={`p-3 rounded-lg border border-slate-200 bg-white ${isExpired ? 'opacity-60 bg-slate-50' : ''} group hover:border-teal-300 transition-colors`}>

                          {/* Top Row: Batch # and Price */}
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-mono text-xs text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                              #{batch.batchNumber}
                            </span>
                            <div className="flex items-center gap-2">
                              <div className="text-right">
                                <div className="text-sm font-bold text-teal-700">
                                  Rs. {batch.sellingPrice}
                                </div>
                              </div>
                              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                <button onClick={() => openBatchForm(product, batch.batchId)} className="p-1 hover:bg-teal-100 rounded transition-colors">
                                  <Edit className="h-3.5 w-3.5 text-teal-600" />
                                </button>
                                <button onClick={() => openDeleteConfirm('batch', batch.batchId, batch.batchNumber)} className="p-1 hover:bg-red-100 rounded transition-colors">
                                  <Trash2 className="h-3.5 w-3.5 text-red-600" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Middle Row: Cost and Markup */}
                          <div className="flex justify-between items-center mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] text-slate-400">
                                Cost: Rs.{batch.costPrice}
                              </span>
                              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1 rounded">
                                +{markup}%
                              </span>
                            </div>
                          </div>

                          {/* Bottom Row: Expiry and Stock */}
                          <div className="flex justify-between items-center pt-2 border-t border-slate-50 mt-1">
                            <div>{expiryBadge}</div>
                            <div className="text-xs font-semibold text-slate-700">
                              {batch.stock} {product.unitType} left
                            </div>
                          </div>
                        </div>);

                    })}
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2">
                  <button onClick={() => openProductForm(product)} className="flex justify-center items-center px-3 py-2.5 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm gap-2">
                    <Edit className="h-4 w-4" />
                    Edit
                  </button>
                  <button onClick={() => openBatchForm(product)} className="flex justify-center items-center px-3 py-2.5 bg-teal-600 border border-transparent rounded-lg text-sm font-semibold text-white hover:bg-teal-700 hover:shadow-md transition-all shadow-sm gap-2">
                    <Plus className="h-4 w-4" />
                    Batch
                  </button>
                  <button onClick={() => openDeleteConfirm('product', product.productId, product.name)} className="flex justify-center items-center px-3 py-2.5 bg-white border border-red-300 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 hover:border-red-400 transition-all shadow-sm gap-2">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </div>
            </div>);

        })}
      </div>

      {/* Modals */}
      <ProductFormModal
        isOpen={showProductForm && !selectedProduct}
        onClose={() => { setShowProductForm(false); setSelectedProduct(null); }}
        product={null}
        onSave={handleSaveProduct}
        mode="add"
      />
      <ProductFormModal
        isOpen={showProductForm && !!selectedProduct}
        onClose={() => { setShowProductForm(false); setSelectedProduct(null); }}
        product={selectedProduct}
        onSave={handleSaveProduct}
        mode="edit"
      />
      <BatchFormModal
        isOpen={showBatchForm && selectedProduct !== null && editingBatchId === null}
        onClose={() => { setShowBatchForm(false); setSelectedProduct(null); }}
        batch={null}
        onSave={handleSaveBatch}
        mode="add"
      />
      <BatchFormModal
        isOpen={showBatchForm && selectedProduct !== null && editingBatchId !== null}
        onClose={() => { setShowBatchForm(false); setEditingBatchId(null); setSelectedProduct(null); }}
        batch={selectedProduct?.batches.find(b => b.batchId === editingBatchId) || null}
        onSave={handleSaveBatch}
        mode="edit"
      />
      <DeleteConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteTarget(null); }}
        onConfirm={handleConfirmDelete}
        title="Delete Confirmation"
        description={deleteTarget?.type === 'product' ? 'Are you sure you want to delete product:' : 'Are you sure you want to delete batch:'}
        itemName={deleteTarget?.name || ''}
      />
    </div>);

}
