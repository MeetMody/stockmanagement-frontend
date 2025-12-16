import React, { useState, useEffect, useCallback } from 'react';
import { Plus } from 'lucide-react';
import api from '../services/api';
import LedgerForm from './LedgerForm';

const Ledger = () => {
  const [ledger, setLedger] = useState([]);
  const [parties, setParties] = useState([]);
  const [selectedParty, setSelectedParty] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [ledgerData, partiesData] = await Promise.all([
        api.ledger.getAll(selectedParty),
        api.parties.getAll(),
      ]);
      setLedger(ledgerData);
      setParties(partiesData);
    } catch (err) {
      alert('Error loading ledger: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedParty]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const calculateBalance = () => {
    let balance = 0;
    ledger.forEach(entry => {
      if (entry.type === 'Debit') {
        balance += entry.amount;
      } else {
        balance -= entry.amount;
      }
    });
    return balance;
  };

  if (showForm) {
    return (
      <LedgerForm
        parties={parties}
        onClose={() => {
          setShowForm(false);
          loadData();
        }}
      />
    );
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Ledger</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 flex items-center gap-2"
        >
          <Plus size={20} /> Add Entry
        </button>
      </div>

      <div className="mb-4">
        <select
          className="w-64 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
          value={selectedParty}
          onChange={(e) => setSelectedParty(e.target.value)}
        >
          <option value="">All Parties</option>
          {parties.map((party) => (
            <option key={party._id} value={party._id}>{party.name}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow overflow-hidden mb-4">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Party</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {ledger.map((entry) => (
                  <tr key={entry._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      {new Date(entry.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{entry.party?.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          entry.type === 'Debit'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {entry.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-semibold">
                      ₹{entry.amount}
                    </td>
                    <td className="px-6 py-4">{entry.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedParty && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-lg">
                Current Balance:{' '}
                <span className="font-bold text-amber-700">
                  ₹{calculateBalance().toFixed(2)}
                </span>
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Ledger;
