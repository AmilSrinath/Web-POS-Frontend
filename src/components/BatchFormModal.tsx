import React, { useState, useEffect } from 'react';
import { X, Calendar, CalendarOff } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Batch } from '../data/mockData';

interface BatchFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  batch?: Batch | null;
  onSave: (batch: Batch) => void;
  mode: 'add' | 'edit';
}

export function BatchFormModal({
  isOpen,
  onClose,
  batch,
  onSave,
  mode
}: BatchFormModalProps) {
  const [formData, setFormData] = useState({
    batchNumber: '',
    hasExpiry: true, // Toggle state
    expiryDate: '',
    stock: 0,
    costPrice: 0,
    sellingPrice: 0
  });

  useEffect(() => {
    if (batch && mode === 'edit') {
      setFormData({
        batchNumber: batch.batchNumber,
        hasExpiry: !!batch.expiryDate, // true if date exists
        expiryDate: batch.expiryDate || '',
        stock: batch.stock,
        costPrice: batch.costPrice,
        sellingPrice: batch.sellingPrice
      });
    } else {
      setFormData({
        batchNumber: '',
        hasExpiry: true,
        expiryDate: '',
        stock: 0,
        costPrice: 0,
        sellingPrice: 0
      });
    }
  }, [batch, mode, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.batchNumber.trim()) return;
    // If hasExpiry is true, validate that the date is selected
    if (formData.hasExpiry && !formData.expiryDate) return;

    const newBatch: Batch = {
      batchId: batch?.batchId || `batch-${Date.now()}`,
      batchNumber: formData.batchNumber,
      expiryDate: formData.hasExpiry ? formData.expiryDate : '',
      stock: formData.stock,
      costPrice: formData.costPrice,
      sellingPrice: formData.sellingPrice
    };

    onSave(newBatch);
    onClose();
  };

  const markup = formData.costPrice > 0 
    ? Math.round((formData.sellingPrice - formData.costPrice) / formData.costPrice * 100)
    : 0;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" style={{ marginTop: 0 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 16 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        >
          {/* Header */}
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900">
              {mode === 'add' ? 'Add New Batch' : 'Edit Batch'}
            </h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-200 rounded-full transition-colors"
            >
              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto custom-scrollbar">
            {/* Batch Number */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Batch Number *
              </label>
              <input
                type="text"
                value={formData.batchNumber}
                onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                placeholder="e.g., CO-2023-A"
              />
            </div>

            {/* Expiry Toggle */}
            <div className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
              formData.hasExpiry ? 'bg-amber-50 border-amber-100' : 'bg-slate-50 border-slate-200'
            }`}>
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${formData.hasExpiry ? 'bg-amber-500 text-white' : 'bg-slate-300 text-slate-500'}`}>
                  {formData.hasExpiry ? <Calendar className="h-4 w-4" /> : <CalendarOff className="h-4 w-4" />}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-700">Expiry Date</p>
                  <p className="text-xs text-slate-500">Does this item expire?</p>
                </div>
              </div>
              
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={formData.hasExpiry}
                  onChange={(e) => setFormData({ ...formData, hasExpiry: e.target.checked })}
                />
                <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
              </label>
            </div>

            {/* Conditional Expiry Date Input */}
            <AnimatePresence>
              {formData.hasExpiry && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Select Expiry Date *
                  </label>
                  <input
                    type="date"
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <hr className="border-slate-100" />

            {/* Stock */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Initial Stock *
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>

            {/* Price Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Cost Price (LKR)
                </label>
                <input
                  type="number"
                  value={formData.costPrice}
                  onChange={(e) => setFormData({ ...formData, costPrice: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Selling Price (LKR)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.sellingPrice}
                  onChange={(e) => setFormData({ ...formData, sellingPrice: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                />
              </div>
            </div>

            {/* Markup Display */}
            {formData.costPrice > 0 && (
              <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-emerald-700 font-medium">Markup Profit</span>
                  <span className="text-lg font-bold text-emerald-600">+{markup}%</span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-2">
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
                {mode === 'add' ? 'Add Batch' : 'Save Changes'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}