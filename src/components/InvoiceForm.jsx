import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import api from '../services/api';
import { calcFine, calcProductAmount } from '../utils/calculations';

const InvoiceForm = ({ onClose }) => {
  const [parties, setParties] = useState([]);
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    partyId: '',
    type: 'Sale',
    gstPercent: 3,
    pricePerGram: 6000,
    items: [],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [partiesData, productsData] = await Promise.all([
        api.parties.getAll(),
        api.products.getAll(),
      ]);
      setParties(partiesData);
      setProducts(productsData.filter(p => p.status === 'In Stock'));
    } catch (err) {
      alert('Error loading data: ' + err.message);
    }
  };

  const addProduct = (productId) => {
    const product = products.find(p => p._id === productId);
    if (!product) return;

    setFormData({
      ...formData,
      items: [...formData.items, {
        productId: product._id,
        name: product.name,
        grossWeight: product.grossWeight,
        purity: product.purity,
        makingCharge: product.makingCharge,
      }],
    });
  };

  const removeProduct = (index) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index),
    });
  };

  const calculateTotals = () => {
    let totalFine = 0;
    let totalAmount = 0;

    formData.items.forEach(item => {
      const fine = calcFine(item.grossWeight, item.purity);
      const amount = calcProductAmount(fine, formData.pricePerGram, item.makingCharge);
      totalFine += fine;
      totalAmount += amount;
    });

    const gstAmount = totalAmount * (formData.gstPercent / 100);
    const grandTotal = totalAmount + gstAmount;

    return { totalFine, totalAmount, gstAmount, grandTotal };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.partyId || formData.items.length === 0) {
      alert('Please select a party and add at least one product');
      return;
    }

    setLoading(true);
    try {
      await api.invoices.create(formData);
      onClose();
    } catch (err) {
      alert('Error creating invoice: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const totals = calculateTotals();

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6">Create Invoice</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Party *</label>
              <select
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.partyId}
                onChange={(e) => setFormData({ ...formData, partyId: e.target.value })}
                required
              >
                <option value="">Select Party</option>
                {parties.map((party) => (
                  <option key={party._id} value={party._id}>{party.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="Sale">Sale</option>
                <option value="Purchase">Purchase</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Price Per Gram (₹)</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.pricePerGram}
                onChange={(e) => setFormData({ ...formData, pricePerGram: parseFloat(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">GST %</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.gstPercent}
                onChange={(e) => setFormData({ ...formData, gstPercent: parseFloat(e.target.value) })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Add Products</label>
            <select
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
              onChange={(e) => {
                addProduct(e.target.value);
                e.target.value = '';
              }}
              value=""
            >
              <option value="">Select Product to Add</option>
              {products.map((product) => (
                <option key={product._id} value={product._id}>
                  {product.name} - {product.grossWeight}g ({product.purity})
                </option>
              ))}
            </select>
          </div>

          {formData.items.length > 0 && (
            <div className="border rounded p-4">
              <h3 className="font-semibold mb-3">Selected Products</h3>
              <div className="space-y-2">
                {formData.items.map((item, index) => {
                  const fine = calcFine(item.grossWeight, item.purity);
                  const amount = calcProductAmount(fine, formData.pricePerGram, item.makingCharge);
                  return (
                    <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          Gross: {item.grossWeight}g | Purity: {item.purity} | Fine: {fine}g | Amount: ₹{amount}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeProduct(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="border-t pt-4">
            <div className="space-y-2 text-right">
              <p>Total Fine Weight: <span className="font-semibold">{totals.totalFine.toFixed(4)}g</span></p>
              <p>Subtotal: <span className="font-semibold">₹{totals.totalAmount.toFixed(2)}</span></p>
              <p>GST ({formData.gstPercent}%): <span className="font-semibold">₹{totals.gstAmount.toFixed(2)}</span></p>
              <p className="text-xl">Grand Total: <span className="font-bold text-amber-600">₹{totals.grandTotal.toFixed(2)}</span></p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-amber-600 text-white py-2 rounded hover:bg-amber-700 disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Invoice'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InvoiceForm;