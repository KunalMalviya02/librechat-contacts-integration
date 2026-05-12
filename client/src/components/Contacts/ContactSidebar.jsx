import React, { useState } from 'react';
import { useContacts } from '../../hooks/useContacts';
import { Search, Upload, Plus, Users } from 'lucide-react';
import ContactList from './ContactList';
import ContactDetail from './ContactDetail';
import ContactForm from './ContactForm';
import CsvImport from './CsvImport';

export default function ContactSidebar() {
  const { search, setSearch } = useContacts();
  const [activeView, setActiveView] = useState('list'); // list, detail, form, import
  const [selectedContact, setSelectedContact] = useState(null);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleContactSelect = (contact) => {
    setSelectedContact(contact);
    setActiveView('detail');
  };

  return (
    <div className="flex flex-col h-full w-80 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
        <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-800 dark:text-gray-100">
          <Users size={20} />
          Contacts
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveView('import')}
            className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md transition-colors"
            title="Import CSV"
          >
            <Upload size={18} className="text-gray-600 dark:text-gray-300" />
          </button>
          <button 
            onClick={() => { setSelectedContact(null); setActiveView('form'); }}
            className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-md transition-colors"
            title="Add Contact"
          >
            <Plus size={18} className="text-gray-600 dark:text-gray-300" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {activeView === 'list' && (
        <div className="p-4 pb-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search contacts..."
              value={search}
              onChange={handleSearchChange}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto">
        {activeView === 'list' && (
          <ContactList onSelect={handleContactSelect} />
        )}
        {activeView === 'detail' && selectedContact && (
          <ContactDetail 
            contact={selectedContact} 
            onBack={() => setActiveView('list')}
            onEdit={() => setActiveView('form')}
          />
        )}
        {activeView === 'form' && (
          <ContactForm 
            contact={selectedContact}
            onBack={() => setActiveView(selectedContact ? 'detail' : 'list')}
            onSuccess={() => setActiveView('list')}
          />
        )}
        {activeView === 'import' && (
          <CsvImport 
            onBack={() => setActiveView('list')}
            onSuccess={() => setActiveView('list')}
          />
        )}
      </div>
    </div>
  );
}
