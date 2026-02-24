import React from 'react';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Users,
  DollarSign,
  Package } from
'lucide-react';
import {
  MOCK_TRANSACTIONS,
  getLowStockProducts,
  MOCK_CUSTOMERS } from
'../data/mockData';
export function Dashboard() {
  const lowStockItems = getLowStockProducts();
  const totalCredit = MOCK_CUSTOMERS.reduce((sum, c) => sum + c.totalCredit, 0);
  // Calculate today's sales (mock calculation)
  const todaySales = 45200;
  const yesterdaySales = 38500;
  const trend = (todaySales - yesterdaySales) / yesterdaySales * 100;
  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">
          Dashboard Overview
        </h1>
        <span className="text-sm text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Today's Sales */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-teal-50 rounded-lg">
              <DollarSign className="h-6 w-6 text-teal-600" />
            </div>
            <span
              className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${trend >= 0 ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}`}>

              {trend >= 0 ?
              <TrendingUp className="h-3 w-3 mr-1" /> :

              <TrendingDown className="h-3 w-3 mr-1" />
              }
              {Math.abs(trend).toFixed(1)}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-slate-500">Today's Sales</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1 font-mono">
            LKR {todaySales.toLocaleString()}
          </p>
        </div>

        {/* Transactions */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-sm font-medium text-slate-500">Transactions</h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">142</p>
        </div>

        {/* Low Stock */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-amber-50 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-amber-600" />
            </div>
            {lowStockItems.length > 0 &&
            <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-full">
                Action Needed
              </span>
            }
          </div>
          <h3 className="text-sm font-medium text-slate-500">
            Low Stock Items
          </h3>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {lowStockItems.length}
          </p>
        </div>

        {/* Outstanding Credit */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-red-50 rounded-lg">
              <Users className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-sm font-medium text-slate-500">
            Outstanding Credit
          </h3>
          <p className="text-2xl font-bold text-red-600 mt-1 font-mono">
            LKR {totalCredit.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Low Stock Alerts */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h3 className="font-bold text-slate-900">Low Stock Alerts</h3>
            <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {lowStockItems.slice(0, 5).map((item) =>
                <tr key={item.productId}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {item.unitType}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                      {item.totalStock} / {item.minStock}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.status === 'Critical' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>

                        {item.status}
                      </span>
                    </td>
                  </tr>
                )}
                {lowStockItems.length === 0 &&
                <tr>
                    <td
                    colSpan={3}
                    className="px-6 py-8 text-center text-slate-500 text-sm">

                      All stock levels are healthy.
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h3 className="font-bold text-slate-900">
              Recent Credit Transactions
            </h3>
            <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {MOCK_TRANSACTIONS.slice(0, 5).map((tx) =>
                <tr key={tx.transactionId}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">
                        {tx.customerName}
                      </div>
                      <div className="text-xs text-slate-500">{tx.date}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${tx.type === 'Payment' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>

                        {tx.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-mono font-medium text-slate-900">
                      LKR {tx.amount.toLocaleString()}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>);

}