import React, { useState, useEffect } from 'react';
import { Package, Users, FileText, BookOpen } from 'lucide-react';
import api from '../services/api';
import { calcFine, calcProductAmount } from '../utils/calculations';

function Dashboard() {
  const [stats, setStats] = useState({ 
    products: 0, 
    parties: 0, 
    invoices: 0, 
    totalValue: 0 
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [products, parties, invoices] = await Promise.all([
        api.products.getAll(),
        api.parties.getAll(),
        api.invoices.getAll(),
      ]);

      const totalValue = products.reduce((sum, p) => {
        const fine = calcFine(p.grossWeight, p.purity);
        return sum + calcProductAmount(fine, p.pricePerGram, p.makingCharge);
      }, 0);

      setStats({
        products: products.length,
        parties: parties.length,
        invoices: invoices.length,
        totalValue: totalValue.toFixed(2),
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Products" 
          value={stats.products} 
          icon={<Package size={32} />} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="Total Parties" 
          value={stats.parties} 
          icon={<Users size={32} />} 
          color="bg-green-500" 
        />
        <StatCard 
          title="Total Invoices" 
          value={stats.invoices} 
          icon={<FileText size={32} />} 
          color="bg-purple-500" 
        />
        <StatCard 
          title="Inventory Value" 
          value={`₹${stats.totalValue}`} 
          icon={<BookOpen size={32} />} 
          color="bg-amber-500" 
        />
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-2xl font-bold mt-2">{value}</p>
        </div>
        <div className={`${color} text-white p-3 rounded-lg`}>{icon}</div>
      </div>
    </div>
  );
}

export default Dashboard;