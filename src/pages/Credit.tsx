import React, { useState } from 'react';
import {
  Search,
  Plus,
  Phone,
  MapPin,
  ArrowUpRight,
  ArrowDownLeft,
  Edit,
  Trash2 } from
'lucide-react';
import { MOCK_CUSTOMERS, MOCK_TRANSACTIONS, Customer } from '../data/mockData';
import { CustomerFormModal } from '../components/CustomerFormModal';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';
export function Credit() {
  const [searchQuery, setSearchQuery] = useState('');
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    MOCK_CUSTOMERS[0]
  );
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [deleteCustomer, setDeleteCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter(
    (c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );
  const customerTransactions = selectedCustomer ?
  MOCK_TRANSACTIONS.filter(
    (t) => t.customerId === selectedCustomer.customerId
  ) :
  [];
  const totalOutstanding = customers.reduce(
    (sum, c) => sum + c.totalCredit,
    0
  );

  const handleSaveCustomer = (customerData: Partial<Customer>) => {
    if (editingCustomer) {
      // Edit mode
      const updated = customers.map(c => c.customerId === editingCustomer.customerId ? { ...c, ...customerData } : c);
      setCustomers(updated);
      const updatedCustomer = updated.find(c => c.customerId === editingCustomer.customerId);
      if (updatedCustomer) {
        setSelectedCustomer(updatedCustomer);
      }
    } else {
      // Add mode
      const newCustomer = { ...customerData, customerId: `c${Date.now()}` } as Customer;
      setCustomers([...customers, newCustomer]);
      setSelectedCustomer(newCustomer);
    }
    setEditingCustomer(null);
  };

  const handleDeleteCustomer = (customerId: string) => {
    setCustomers(customers.filter(c => c.customerId !== customerId));
    if (selectedCustomer?.customerId === customerId) {
      setSelectedCustomer(customers.find(c => c.customerId !== customerId) || null);
    }
  };

  const openCustomerForm = (customer: Customer | null = null) => {
    setEditingCustomer(customer);
    setShowCustomerForm(true);
  };

  const openDeleteConfirm = (customer: Customer) => {
    setDeleteCustomer(customer);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (deleteCustomer) {
      handleDeleteCustomer(deleteCustomer.customerId);
    }
  };
  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-4rem)] flex flex-col">
      {/* Header Stats */}
      <div className="mb-8 bg-slate-900 rounded-xl p-6 text-white shadow-lg flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Credit Management</h1>
          <p className="text-slate-400">Track customer balances and payments</p>
        </div>
        <div className="text-right">
          <p className="text-slate-400 text-sm mb-1">Total Outstanding</p>
          <p className="text-3xl font-mono font-bold text-teal-400">
            LKR {totalOutstanding.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        {/* Customer List Sidebar */}
        <div className="w-80 flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search customers..."
                className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)} />

            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredCustomers.map((customer) =>
            <div
              key={customer.customerId}
              className={`w-full text-left border-b border-slate-100 hover:bg-slate-50 transition-colors ${selectedCustomer?.customerId === customer.customerId ? 'bg-teal-50 border-l-4 border-l-teal-600' : 'border-l-4 border-l-transparent'} group`}>
              <button
                onClick={() => setSelectedCustomer(customer)}
                className="w-full p-4">

                <div className="flex justify-between items-start mb-1">
                  <span
                  className={`font-semibold text-sm ${selectedCustomer?.customerId === customer.customerId ? 'text-teal-900' : 'text-slate-900'}`}>

                    {customer.name}
                  </span>
                  <div className="flex items-center gap-2">
                    {customer.totalCredit > 0 &&
                  <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                        {customer.totalCredit.toLocaleString()}
                      </span>
                  }
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                      <button onClick={(e) => { e.stopPropagation(); openCustomerForm(customer); }} className="p-1 hover:bg-teal-100 rounded transition-colors">
                        <Edit className="h-3.5 w-3.5 text-teal-600" />
                      </button>
                      <button onClick={(e) => { e.stopPropagation(); openDeleteConfirm(customer); }} className="p-1 hover:bg-red-100 rounded transition-colors">
                        <Trash2 className="h-3.5 w-3.5 text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center text-xs text-slate-500 gap-2">
                  <Phone className="h-3 w-3" /> {customer.phone}
                </div>
              </button>
            </div>
            )}
          </div>
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <button onClick={() => openCustomerForm(null)} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors shadow-sm">
              <Plus className="h-4 w-4" /> New Customer
            </button>
          </div>
        </div>

        {/* Customer Details & Ledger */}
        <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          {selectedCustomer ?
          <>
              {/* Customer Header */}
              <div className="p-6 border-b border-slate-200 bg-slate-50 flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 mb-2">
                    {selectedCustomer.name}
                  </h2>
                  <div className="flex gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-4 w-4 text-slate-400" />
                      {selectedCustomer.phone}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-slate-400" />
                      {selectedCustomer.address}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => openCustomerForm(selectedCustomer)} className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 shadow-sm transition-colors">
                    <Edit className="h-4 w-4" />
                    Edit Customer
                  </button>
                  <button onClick={() => openDeleteConfirm(selectedCustomer)} className="flex items-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </div>

              {/* Ledger Table */}
              <div className="flex-1 overflow-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50 sticky top-0">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Debit (Given)
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Credit (Paid)
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                        Balance
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {customerTransactions.length > 0 ?
                  customerTransactions.map((tx) =>
                  <tr
                    key={tx.transactionId}
                    className="hover:bg-slate-50">

                          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                            {tx.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                            {tx.description}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                            {tx.type === 'Credit' ?
                      <span className="text-red-600 font-medium flex items-center justify-end gap-1">
                                <ArrowUpRight className="h-3 w-3" />{' '}
                                {tx.amount.toLocaleString()}
                              </span> :

                      '-'
                      }
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                            {tx.type === 'Payment' ?
                      <span className="text-green-600 font-medium flex items-center justify-end gap-1">
                                <ArrowDownLeft className="h-3 w-3" />{' '}
                                {tx.amount.toLocaleString()}
                              </span> :

                      '-'
                      }
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-mono font-bold text-slate-900">
                            {tx.balance.toLocaleString()}
                          </td>
                        </tr>
                  ) :

                  <tr>
                        <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-slate-500">

                          No transactions found for this customer.
                        </td>
                      </tr>
                  }
                  </tbody>
                </table>
              </div>
            </> :

          <div className="flex-1 flex items-center justify-center text-slate-400">
              Select a customer to view details
            </div>
          }
        </div>
      </div>

      {/* Modals */}
      <CustomerFormModal
        isOpen={showCustomerForm && !editingCustomer}
        onClose={() => { setShowCustomerForm(false); setEditingCustomer(null); }}
        customer={null}
        onSave={handleSaveCustomer}
        mode="add"
      />
      <CustomerFormModal
        isOpen={showCustomerForm && !!editingCustomer}
        onClose={() => { setShowCustomerForm(false); setEditingCustomer(null); }}
        customer={editingCustomer}
        onSave={handleSaveCustomer}
        mode="edit"
      />
      <DeleteConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => { setShowDeleteConfirm(false); setDeleteCustomer(null); }}
        onConfirm={handleConfirmDelete}
        title="Delete Customer"
        description="Are you sure you want to delete customer:"
        itemName={deleteCustomer?.name || ''}
      />
    </div>);

}
