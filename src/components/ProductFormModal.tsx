import React, { useState, useEffect } from 'react';
import { X, Bell, BellOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product, UnitType } from '../data/mockData';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
  onSave: (product: Partial<Product>) => void;
  mode: 'add' | 'edit';
}

export function ProductFormModal({
  isOpen,
  onClose,
  product,
  onSave,
  mode
}: ProductFormModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    billName: '',
    category: 'Dry Goods' as const,
    unitType: 'Piece' as UnitType,
    isLowStockAlert: true,
    minStock: 10,
    barcode: ''
  });

  useEffect(() => {
    if (product && mode === 'edit') {
      setFormData({
        name: product.name,
        description: product.description || '',
        billName: product.billName || '',
        category: product.category,
        unit: product.unit,
        isLowStockAlert: (product.minStock ?? 0) > 0,
        minStock: product.minStock || 10,
        barcode: product.barcode || ''
      });
    } else {
      setFormData({
        name: '',
        description: '',
        billName: '',
        category: 'Dry Goods',
        unitType: 'Piece',
        isLowStockAlert: true,
        minStock: 10,
        barcode: ''
      });
    }
  }, [product, mode, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    
    onSave({
      ...formData,
      // If alert is disabled, we set minStock to 0
      minStock: formData.isLowStockAlert ? formData.minStock : 0,
      productId: product?.productId || `p${Date.now()}`
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" style={{ marginTop: 0 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        >
          {/* Header */}
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900">
              {mode === 'add' ? 'Add New Product' : 'Edit Product'}
            </h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-200 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto custom-scrollbar">
            {/* Product Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Product Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="e.g: Apple"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Product Description
              </label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="e.g: Green Apple"
              />
            </div>

            {/* Bill Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Product Name For Bill *
              </label>
              <input
                type="text"
                value={formData.billName}
                onChange={(e) => setFormData({ ...formData, billName: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="e.g: ඇපල්"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
               {/* Category */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option>Beverages</option>
                  <option>Dry Goods</option>
                  <option>Fresh</option>
                  <option>Household</option>
                  <option>Snacks</option>
                </select>
              </div>

              {/* Unit Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Unit Type *
                </label>
                <select
                  value={formData.unitType}
                  onChange={(e) => setFormData({ ...formData, unitType: e.target.value as UnitType })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="Piece">Pieces</option>
                  <option value="Kg">Kg</option>
                  <option value="Liquid">Liters</option>
                </select>
              </div>
            </div>

            {/* Barcode */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Barcode
              </label>
              <input
                type="text"
                value={formData.barcode}
                onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Optional"
              />
            </div>

            {/* --- NEW: LOW STOCK ALERT SECTION --- */}
            <div className="pt-2">
              <div 
                className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                  formData.isLowStockAlert ? 'bg-teal-50 border-teal-100' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${formData.isLowStockAlert ? 'bg-teal-500 text-white' : 'bg-slate-300 text-slate-500'}`}>
                    {formData.isLowStockAlert ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">Low Stock Alert</p>
                    <p className="text-xs text-slate-500">Enable stock notifications</p>
                  </div>
                </div>
                
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={formData.isLowStockAlert}
                    onChange={(e) => setFormData({ ...formData, isLowStockAlert: e.target.checked })}
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
                </label>
              </div>

              {/* Conditional Minimum Stock Field */}
              <AnimatePresence>
                {formData.isLowStockAlert && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Minimum Stock Level *
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={formData.minStock}
                      onChange={(e) => setFormData({ ...formData, minStock: parseInt(e.target.value) || 1 })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 shadow-lg shadow-teal-600/20 transition-all"
              >
                {mode === 'add' ? 'Add Product' : 'Save Changes'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}