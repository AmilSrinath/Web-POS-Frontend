import React, { useState } from 'react';
import { NavBar } from './components/NavBar';
import { CustomerNavBar } from './components/CustomerNavBar';
import { Dashboard } from './pages/Dashboard';
import { Sales } from './pages/Sales';
import { Products } from './pages/Products';
import { Credit } from './pages/Credit';
import { CustomerPortal } from './pages/CustomerPortal';
import { motion, AnimatePresence } from 'framer-motion';
import { Customer } from './data/mockData';
export function App() {
  const [appMode, setAppMode] = useState<'staff' | 'customer'>('staff');
  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'sales' | 'products' | 'credit'>(
    'dashboard');
  const [currentCustomer, setCurrentCustomer] = useState<Customer | null>(null);
  return (
    <div
      className={`min-h-screen font-sans ${appMode === 'customer' ? 'bg-slate-100' : 'bg-slate-50'} text-slate-900`}>

      {appMode === 'staff' ?
      <NavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSwitchToCustomer={() => setAppMode('customer')} /> :


      <CustomerNavBar
        customerName={currentCustomer?.name}
        onExit={() => {
          setAppMode('staff');
          setCurrentCustomer(null);
        }} />

      }

      <main className="relative">
        <AnimatePresence mode="wait">
          {appMode === 'staff' ?
          <motion.div
            key={activeTab}
            initial={{
              opacity: 0,
              y: 10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            transition={{
              duration: 0.2
            }}>

              {activeTab === 'dashboard' && <Dashboard />}
              {activeTab === 'sales' && <Sales />}
              {activeTab === 'products' && <Products />}
              {activeTab === 'credit' && <Credit />}
            </motion.div> :

          <motion.div
            key="customer-portal"
            initial={{
              opacity: 0,
              scale: 0.98
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0,
              scale: 0.98
            }}
            transition={{
              duration: 0.3
            }}>

              <CustomerPortal
              currentCustomer={currentCustomer}
              setCurrentCustomer={setCurrentCustomer} />

            </motion.div>
          }
        </AnimatePresence>
      </main>
    </div>);

}