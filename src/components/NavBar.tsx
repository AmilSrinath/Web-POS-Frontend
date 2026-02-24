import React from 'react';
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  CreditCard,
  Store,
  Users } from
'lucide-react';
import { motion } from 'framer-motion';
interface NavBarProps {
  activeTab: 'dashboard' | 'sales' | 'products' | 'credit';
  setActiveTab: (tab: 'dashboard' | 'sales' | 'products' | 'credit') => void;
  onSwitchToCustomer: () => void;
}
export function NavBar({
  activeTab,
  setActiveTab,
  onSwitchToCustomer
}: NavBarProps) {
  const tabs = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard
  },
  {
    id: 'sales',
    label: 'Sales',
    icon: ShoppingCart
  },
  {
    id: 'products',
    label: 'Products',
    icon: Package
  },
  {
    id: 'credit',
    label: 'Credit',
    icon: CreditCard
  }] as
  const;
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-teal-600 p-1.5 rounded-lg">
                <Store className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-900 tracking-tight">
                AMA Stores
              </span>
            </div>
            <div className="hidden sm:ml-10 sm:flex sm:space-x-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-2
                      ${isActive ? 'text-teal-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}
                    `}>

                    {isActive &&
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-teal-50 rounded-md border border-teal-100"
                      initial={false}
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 30
                      }} />

                    }
                    <span className="relative z-10 flex items-center gap-2">
                      <Icon
                        className={`h-4 w-4 ${isActive ? 'text-teal-600' : 'text-slate-500'}`} />

                      {tab.label}
                    </span>
                  </button>);

              })}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={onSwitchToCustomer}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg text-sm font-medium transition-colors border border-indigo-200">

              <Users className="h-4 w-4" />
              Customer View
            </button>

            <div className="flex items-center pl-4 border-l border-slate-200">
              <div className="flex flex-col items-end mr-4">
                <span className="text-xs text-slate-500 font-medium">
                  Current User
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  Kasun (Manager)
                </span>
              </div>
              <div className="h-8 w-8 rounded-full bg-teal-100 flex items-center justify-center border border-teal-200 text-teal-700 font-bold text-xs">
                KM
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>);

}