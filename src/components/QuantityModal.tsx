import React, { useEffect, useState, useRef } from 'react';
import { X, Scale, Droplets, Package, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Product, Batch } from '../data/mockData';
interface QuantityModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  batch: Batch | null;
  onConfirm: (quantity: number) => void;
}
export function QuantityModal({
  isOpen,
  onClose,
  product,
  batch,
  onConfirm
}: QuantityModalProps) {
  const [quantity, setQuantity] = useState<string>('');
  const [kgMode, setKgMode] = useState<'kg' | 'g'>('kg');
  const [liquidMode, setLiquidMode] = useState<'L' | 'mL' | 'Bottle'>('L');
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isOpen) {
      setQuantity('');
      setKgMode('kg');
      setLiquidMode('L');
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, product]);
  if (!isOpen || !product || !batch) return null;
  // Compute display quantity in base unit for total price
  const getRawQty = (): number => {
    const val = parseFloat(quantity);
    if (isNaN(val) || val <= 0) return 0;
    if (product.unitType === 'Kg' && kgMode === 'g') return val / 1000;
    if (product.unitType === 'Liquid' && liquidMode === 'mL') return val / 1000;
    return val;
  };
  const rawQty = getRawQty();
  const total = rawQty * batch.sellingPrice;
  const isValid = rawQty > 0;
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    onConfirm(rawQty);
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  };
  const setPreset = (val: number) => {
    setQuantity(val.toString());
    inputRef.current?.focus();
  };
  const stepPiece = (delta: number) => {
    const cur = parseInt(quantity) || 0;
    const next = Math.max(1, cur + delta);
    setQuantity(next.toString());
  };
  // ── Unit label shown inside input ──
  const inputSuffix =
  product.unitType === 'Kg' ?
  kgMode :
  product.unitType === 'Liquid' ?
  liquidMode :
  'pcs';
  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
        onKeyDown={handleKeyDown}>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.92,
            y: 16
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0
          }}
          exit={{
            opacity: 0,
            scale: 0.92,
            y: 16
          }}
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 28
          }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">

          {/* Header */}
          <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-lg border ${product.unitType === 'Liquid' ? 'bg-blue-50 border-blue-100 text-blue-500' : product.unitType === 'Kg' ? 'bg-green-50 border-green-100 text-green-600' : 'bg-purple-50 border-purple-100 text-purple-600'}`}>

                {product.unitType === 'Liquid' ?
                <Droplets className="h-5 w-5" /> :
                product.unitType === 'Kg' ?
                <Scale className="h-5 w-5" /> :

                <Package className="h-5 w-5" />
                }
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 leading-tight">
                  {product.name}
                </h3>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  Batch #{batch.batchNumber} · LKR {batch.sellingPrice} /{' '}
                  {product.unitType === 'Kg' ?
                  'kg' :
                  product.unitType === 'Liquid' ?
                  'L' :
                  'pc'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-200 rounded-full transition-colors">

              <X className="h-5 w-5 text-slate-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* ── PIECE UI ── */}
            {product.unitType === 'Piece' &&
            <>
                <p className="text-sm font-semibold text-slate-600 text-center">
                  How many pieces?
                </p>

                {/* Stepper */}
                <div className="flex items-center justify-center gap-4">
                  <button
                  type="button"
                  onClick={() => stepPiece(-1)}
                  className="h-12 w-12 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">

                    <Minus className="h-5 w-5 text-slate-700" />
                  </button>
                  <input
                  ref={inputRef}
                  type="number"
                  min="1"
                  step="1"
                  placeholder="0"
                  className="w-28 text-5xl font-bold text-center border-2 border-slate-200 rounded-xl py-3 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 outline-none transition-all"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)} />

                  <button
                  type="button"
                  onClick={() => stepPiece(1)}
                  className="h-12 w-12 rounded-full bg-teal-600 hover:bg-teal-700 flex items-center justify-center transition-colors shadow-md">

                    <Plus className="h-5 w-5 text-white" />
                  </button>
                </div>

                {/* Quick presets */}
                <div className="grid grid-cols-6 gap-2">
                  {[1, 2, 3, 5, 10, 20].map((v) =>
                <button
                  key={v}
                  type="button"
                  onClick={() => setPreset(v)}
                  className={`py-2 rounded-xl border text-sm font-bold transition-all ${quantity === v.toString() ? 'bg-teal-600 text-white border-teal-600 shadow-md' : 'bg-white text-slate-700 border-slate-200 hover:bg-teal-50 hover:border-teal-300'}`}>

                      {v}
                    </button>
                )}
                </div>
              </>
            }

            {/* ── KG UI ── */}
            {product.unitType === 'Kg' &&
            <>
                <p className="text-sm font-semibold text-slate-600 text-center">
                  How much weight?
                </p>

                {/* kg / g toggle */}
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  {(['kg', 'g'] as const).map((mode) =>
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setKgMode(mode);
                    setQuantity('');
                  }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${kgMode === mode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>

                      {mode === 'kg' ? 'Kilograms (kg)' : 'Grams (g)'}
                    </button>
                )}
                </div>

                {/* Presets */}
                <div className="grid grid-cols-3 gap-2">
                  {kgMode === 'kg' ?
                [0.25, 0.5, 1, 2, 5, 10].map((v) =>
                <button
                  key={v}
                  type="button"
                  onClick={() => setPreset(v)}
                  className={`py-2.5 rounded-xl border text-sm font-bold transition-all ${quantity === v.toString() ? 'bg-green-600 text-white border-green-600 shadow-md' : 'bg-white text-slate-700 border-slate-200 hover:bg-green-50 hover:border-green-300'}`}>

                          {v < 1 ? `${v * 1000}g` : `${v} kg`}
                        </button>
                ) :
                [100, 250, 500, 750, 1000, 2000].map((v) =>
                <button
                  key={v}
                  type="button"
                  onClick={() => setPreset(v)}
                  className={`py-2.5 rounded-xl border text-sm font-bold transition-all ${quantity === v.toString() ? 'bg-green-600 text-white border-green-600 shadow-md' : 'bg-white text-slate-700 border-slate-200 hover:bg-green-50 hover:border-green-300'}`}>

                          {v}g
                        </button>
                )}
                </div>

                {/* Input */}
                <div className="relative">
                  <input
                  ref={inputRef}
                  type="number"
                  min="0"
                  step="0.001"
                  placeholder="0"
                  className="block w-full px-4 py-4 text-3xl font-bold text-center border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 outline-none transition-all pr-16"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)} />

                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-lg">
                    {kgMode}
                  </span>
                </div>
              </>
            }

            {/* ── LIQUID UI ── */}
            {product.unitType === 'Liquid' &&
            <>
                <p className="text-sm font-semibold text-slate-600 text-center">
                  How much liquid?
                </p>

                {/* L / mL / Bottle toggle */}
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  {(['L', 'mL', 'Bottle'] as const).map((mode) =>
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setLiquidMode(mode);
                    setQuantity('');
                  }}
                  className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${liquidMode === mode ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>

                      {mode}
                    </button>
                )}
                </div>

                {/* Presets */}
                <div className="grid grid-cols-3 gap-2">
                  {liquidMode === 'L' &&
                [0.25, 0.5, 1, 2, 5, 10].map((v) =>
                <button
                  key={v}
                  type="button"
                  onClick={() => setPreset(v)}
                  className={`py-2.5 rounded-xl border text-sm font-bold transition-all ${quantity === v.toString() ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50 hover:border-blue-300'}`}>

                        {v === 0.25 ? '¼ L' : v === 0.5 ? '½ L' : `${v} L`}
                      </button>
                )}
                  {liquidMode === 'mL' &&
                [100, 250, 500, 750, 1000, 2000].map((v) =>
                <button
                  key={v}
                  type="button"
                  onClick={() => setPreset(v)}
                  className={`py-2.5 rounded-xl border text-sm font-bold transition-all ${quantity === v.toString() ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50 hover:border-blue-300'}`}>

                        {v}ml
                      </button>
                )}
                  {liquidMode === 'Bottle' &&
                [1, 2, 3, 6, 12, 24].map((v) =>
                <button
                  key={v}
                  type="button"
                  onClick={() => setPreset(v)}
                  className={`py-2.5 rounded-xl border text-sm font-bold transition-all ${quantity === v.toString() ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50 hover:border-blue-300'}`}>

                        {v}
                      </button>
                )}
                </div>

                {/* Input */}
                <div className="relative">
                  <input
                  ref={inputRef}
                  type="number"
                  min="0"
                  step={liquidMode === 'L' ? '0.01' : '1'}
                  placeholder="0"
                  className="block w-full px-4 py-4 text-3xl font-bold text-center border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:ring-4 focus:ring-teal-500/20 outline-none transition-all pr-24"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)} />

                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-base">
                    {inputSuffix}
                  </span>
                </div>
              </>
            }

            {/* Live Total */}
            <div
              className={`rounded-xl px-4 py-3 flex justify-between items-center transition-all ${isValid ? 'bg-teal-50 border border-teal-100' : 'bg-slate-50 border border-slate-100'}`}>

              <span className="text-sm font-medium text-slate-600">Total</span>
              <span
                className={`text-xl font-bold font-mono transition-colors ${isValid ? 'text-teal-700' : 'text-slate-400'}`}>

                {isValid ? `LKR ${total.toFixed(2)}` : 'LKR —'}
              </span>
            </div>

            {/* Stock info */}
            <p className="text-center text-xs text-slate-400">
              Available:{' '}
              <span className="font-semibold text-slate-600">
                {batch.stock} {product.unitType}
              </span>
            </p>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-700 font-semibold hover:bg-slate-50 transition-colors">

                Cancel
              </button>
              <button
                type="submit"
                disabled={!isValid}
                className="px-4 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 shadow-lg shadow-teal-600/20 disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed transition-all">

                Add to Cart
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>);

}