import React, { useState } from 'react';
import {
  Search,
  CreditCard,
  History,
  ArrowUpRight,
  ArrowDownLeft,
  Phone,
  MapPin } from
'lucide-react';
import { MOCK_CUSTOMERS, MOCK_TRANSACTIONS, Customer } from '../data/mockData';
import { motion } from 'framer-motion';
interface CustomerPortalProps {
  currentCustomer: Customer | null;
  setCurrentCustomer: (customer: Customer | null) => void;
}
export function CustomerPortal({
  currentCustomer,
  setCurrentCustomer
}: CustomerPortalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  // Filter customers for login screen
  const filteredCustomers = MOCK_CUSTOMERS.filter(
    (c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );
  // Get transactions for logged in customer
  const transactions = currentCustomer ?
  MOCK_TRANSACTIONS.filter(
    (t) => t.customerId === currentCustomer.customerId
  ) :
  [];
  // Login Screen (Select Customer)
  if (!currentCustomer) {
    return (
      <div className="max-w-md mx-auto mt-16 px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Welcome to AMA Stores
          </h1>
          <p className="text-slate-500 mt-2">
            Please identify yourself to view your account
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name or phone..."
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus />

            </div>
          </div>

          <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
            {filteredCustomers.length > 0 ?
            filteredCustomers.map((customer) =>
            <button
              key={customer.customerId}
              onClick={() => setCurrentCustomer(customer)}
              className="w-full text-left p-4 hover:bg-indigo-50 transition-colors flex justify-between items-center group">

                  <div>
                    <div className="font-semibold text-slate-900 group-hover:text-indigo-700">
                      {customer.name}
                    </div>
                    <div className="text-sm text-slate-500 flex items-center gap-2">
                      <Phone className="h-3 w-3" /> {customer.phone}
                    </div>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-slate-100 group-hover:bg-indigo-100 flex items-center justify-center text-slate-400 group-hover:text-indigo-600">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </button>
            ) :

            <div className="p-8 text-center text-slate-500">
                No customers found
              </div>
            }
          </div>
        </div>
      </div>);

  }
  // Dashboard Screen (Logged In)
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Hello, {currentCustomer.name}
          </h1>
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-500">
            <span className="flex items-center gap-1.5">
              <Phone className="h-4 w-4" /> {currentCustomer.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" /> {currentCustomer.address}
            </span>
          </div>
        </div>
        <button
          onClick={() => setCurrentCustomer(null)}
          className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">

          Switch Account
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Credit Balance Card */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg">

          <div className="flex items-center gap-3 mb-4 opacity-90">
            <CreditCard className="h-5 w-5" />
            <span className="font-medium">Outstanding Balance</span>
          </div>
          <div className="text-4xl font-bold mb-2">
            LKR {currentCustomer.totalCredit.toLocaleString()}
          </div>
          <p className="text-indigo-200 text-sm">
            {currentCustomer.totalCredit > 0 ?
            'Please settle your payment soon.' :
            'You have no outstanding payments.'}
          </p>
        </motion.div>

        {/* Stats Card 1 */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.1
          }}
          className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">

          <div className="text-slate-500 text-sm font-medium mb-1">
            Last Payment
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {transactions.find((t) => t.type === 'Payment')?.date || 'N/A'}
          </div>
          <div className="text-emerald-600 text-sm font-medium mt-1 flex items-center gap-1">
            <ArrowDownLeft className="h-3 w-3" />
            Recent activity
          </div>
        </motion.div>

        {/* Stats Card 2 */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.2
          }}
          className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">

          <div className="text-slate-500 text-sm font-medium mb-1">
            Total Transactions
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {transactions.length}
          </div>
          <div className="text-slate-400 text-sm mt-1">Lifetime history</div>
        </motion.div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-indigo-50 p-2 rounded-lg text-indigo-600">
            <History className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            Transaction History
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 text-right">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.length > 0 ?
              transactions.map((tx) =>
              <tr key={tx.transactionId} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 text-sm text-slate-600 font-mono">
                      {tx.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900">
                      <div className="font-medium">{tx.description}</div>
                      <div className="text-xs text-slate-500">{tx.type}</div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${tx.type === 'Payment' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-700'}`}>

                        {tx.type === 'Payment' ? '-' : '+'} LKR{' '}
                        {tx.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-bold text-slate-700">
                      LKR {tx.balance.toLocaleString()}
                    </td>
                  </tr>
              ) :

              <tr>
                  <td
                  colSpan={4}
                  className="px-6 py-12 text-center text-slate-500">

                    No transactions found
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>);

}