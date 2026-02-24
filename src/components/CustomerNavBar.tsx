import React from 'react';
import { Store, User, LogOut } from 'lucide-react';
interface CustomerNavBarProps {
  customerName?: string;
  onExit: () => void;
}
export function CustomerNavBar({ customerName, onExit }: CustomerNavBarProps) {
  return (
    <nav className="bg-indigo-600 border-b border-indigo-700 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-white/10 p-1.5 rounded-lg backdrop-blur-sm">
                <Store className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                AMA Stores{' '}
                <span className="font-normal text-indigo-200 text-sm ml-1">
                  Customer Portal
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {customerName &&
            <div className="flex items-center gap-2 text-indigo-100 bg-indigo-700/50 px-3 py-1.5 rounded-full border border-indigo-500/30">
                <User className="h-4 w-4" />
                <span className="text-sm font-medium">{customerName}</span>
              </div>
            }

            <button
              onClick={onExit}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-indigo-100 hover:bg-indigo-700 hover:text-white transition-colors border border-transparent hover:border-indigo-500">

              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>
        </div>
      </div>
    </nav>);

}