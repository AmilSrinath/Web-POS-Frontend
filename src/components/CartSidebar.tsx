import React from 'react';
import { Trash2, Plus, Minus, ShoppingCart, CreditCard } from 'lucide-react';
import { CartItem } from '../data/mockData';
interface CartSidebarProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, batchId: string, delta: number) => void;
  onRemoveItem: (productId: string, batchId: string) => void;
  onClearCart: () => void;
  onProcessSale: () => void;
}
export function CartSidebar({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onProcessSale
}: CartSidebarProps) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = 0; // Configurable
  const total = subtotal + tax;
  return (
    <div className="w-full sm:w-[37rem] bg-white border-l border-slate-200 flex flex-col h-[calc(100vh-4rem)] fixed right-0 top-16 shadow-xl z-20">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-5 w-5 text-teal-600" />
          <h2 className="font-bold text-slate-900">Current Sale</h2>
        </div>
        <span className="bg-teal-100 text-teal-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
          {cart.length} Items
        </span>
      </div>

      {/* Cart Items List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {cart.length === 0 ?
        <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
            <ShoppingCart className="h-16 w-16 opacity-20" />
            <p className="text-sm">Cart is empty</p>
            <p className="text-xs text-center max-w-[200px]">
              Select products from the grid to add them to the sale.
            </p>
          </div> :

        cart.map((item) =>
        <div
          key={`${item.productId}-${item.batchId}`}
          className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm hover:border-teal-200 transition-colors">

              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    Batch: {item.batchNumber}
                  </p>
                </div>
                <button
              onClick={() => onRemoveItem(item.productId, item.batchId)}
              className="text-slate-400 hover:text-red-500 transition-colors">

                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center border border-slate-200 rounded-md">
                  <button
                onClick={() =>
                onUpdateQuantity(item.productId, item.batchId, -1)
                }
                className="p-1 hover:bg-slate-100 text-slate-600">

                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="px-3 text-sm font-medium text-slate-900 min-w-[2rem] text-center">
                    {item.quantity}
                  </span>
                  <button
                onClick={() =>
                onUpdateQuantity(item.productId, item.batchId, 1)
                }
                className="p-1 hover:bg-slate-100 text-slate-600">

                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500">
                    {item.quantity} x {item.price.toFixed(2)}
                  </div>
                  <div className="font-mono font-bold text-slate-900">
                    {(item.quantity * item.price).toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
        )
        }
      </div>

      {/* Footer / Totals */}
      <div className="border-t border-slate-200 bg-slate-50 p-4 space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-slate-600">
            <span>Subtotal</span>
            <span className="font-mono">LKR {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-slate-600">
            <span>Tax (0%)</span>
            <span className="font-mono">LKR {tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-slate-900 pt-2 border-t border-slate-200">
            <span>Total</span>
            <span className="font-mono text-teal-700">
              LKR {total.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onClearCart}
            disabled={cart.length === 0}
            className="px-4 py-2.5 border border-slate-300 rounded-lg text-slate-600 font-medium text-sm hover:bg-white hover:text-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">

            Clear
          </button>
          <button
            onClick={onProcessSale}
            disabled={cart.length === 0}
            className="col-span-1 px-4 py-2.5 bg-teal-600 text-white rounded-lg font-bold text-sm hover:bg-teal-700 shadow-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">

            <CreditCard className="h-4 w-4" />
            Process
          </button>
        </div>
      </div>
    </div>);

}