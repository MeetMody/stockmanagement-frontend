import React, { useState } from 'react';
import { User, Package, Users, FileText, BookOpen, LogOut, Menu, X } from 'lucide-react';

function Sidebar({ currentView, setCurrentView, onLogout, user }) {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Menu size={20} /> },
    { id: 'products', label: 'Products', icon: <Package size={20} /> },
    { id: 'parties', label: 'Parties', icon: <Users size={20} /> },
    { id: 'invoices', label: 'Invoices', icon: <FileText size={20} /> },
    { id: 'ledger', label: 'Ledger', icon: <BookOpen size={20} /> },
  ];

  return (
    <div className={`${isOpen ? 'w-64' : 'w-20'} bg-amber-900 text-white transition-all duration-300 relative`}>
      <div className="p-4 flex items-center justify-between">
        {isOpen && <h2 className="text-xl font-bold">Jewellery ERP</h2>}
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-amber-800 rounded">
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav className="mt-8">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-amber-800 transition-colors ${
              currentView === item.id ? 'bg-amber-800 border-l-4 border-amber-400' : ''
            }`}
          >
            {item.icon}
            {isOpen && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="absolute bottom-0 w-full p-4 border-t border-amber-800">
        <div className={`flex items-center gap-3 ${!isOpen && 'justify-center'}`}>
          <User size={20} />
          {isOpen && (
            <div className="flex-1">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-amber-300">{user.email}</p>
            </div>
          )}
        </div>
        <button
          onClick={onLogout}
          className="mt-3 w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 py-2 rounded"
        >
          <LogOut size={16} />
          {isOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;