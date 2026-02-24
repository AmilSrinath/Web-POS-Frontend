import React from 'react';
import { X, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product, Batch } from '../data/mockData';
interface BatchSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onSelectBatch: (product: Product, batch: Batch) => void;
}
export function BatchSelectorModal({
  isOpen,
  onClose,
  product,
  onSelectBatch
}: BatchSelectorModalProps) {
  if (!isOpen || !product) return null;
  const getExpiryStatus = (dateStr: string) => {
    const today = new Date();
    const expiry = new Date(dateStr);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays < 30)
    return {
      color: 'text-red-600 bg-red-50 border-red-100',
      label: 'Expiring Soon'
    };
    if (diffDays < 90)
    return {
      color: 'text-amber-600 bg-amber-50 border-amber-100',
      label: 'Check Date'
    };
    return {
      color: 'text-green-600 bg-green-50 border-green-100',
      label: 'Good'
    };
  };
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          exit={{
            opacity: 0,
            scale: 0.95
          }}
          className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden">

          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Select Batch</h3>
              <p className="text-sm text-slate-500">
                Choose a batch for{' '}
                <span className="font-semibold text-teal-700">
                  {product.name}
                </span>
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-200 rounded-full transition-colors">

              <X className="h-5 w-5 text-slate-500" />
            </button>
          </div>

          <div className="p-6">
            <div className="overflow-hidden rounded-lg border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Batch #
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Expiry
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {product.batches.map((batch) => {
                    const status = getExpiryStatus(batch.expiryDate);
                    return (
                      <tr
                        key={batch.batchId}
                        className="hover:bg-slate-50 transition-colors">

                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                          {batch.batchNumber}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="flex flex-col">
                            <span className="text-slate-700">
                              {batch.expiryDate}
                            </span>
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full border w-fit mt-1 ${status.color}`}>

                              {status.label}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                          {batch.stock} {product.unitType}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-mono font-medium text-slate-900">
                          LKR {batch.sellingPrice.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <button
                            onClick={() => onSelectBatch(product, batch)}
                            disabled={batch.stock <= 0}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${batch.stock > 0 ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-sm' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>

                            {batch.stock > 0 ? 'Select' : 'Out of Stock'}
                          </button>
                        </td>
                      </tr>);

                  })}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>);

}