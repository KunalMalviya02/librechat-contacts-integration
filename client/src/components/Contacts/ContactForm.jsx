import React, { useState } from 'react';
import { useContacts } from '../../hooks/useContacts';
import { ArrowLeft, Save, Plus, Trash2 } from 'lucide-react';

export default function ContactForm({ contact, onBack, onSuccess }) {
  const { createContact, updateContact } = useContacts();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: contact?.name || '',
    company: contact?.company || '',
    role: contact?.role || '',
    email: contact?.email || '',
    notes: contact?.notes || '',
    attributes: contact?.attributes || {}
  });

  const [newAttrKey, setNewAttrKey] = useState('');
  const [newAttrValue, setNewAttrValue] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddAttribute = () => {
    if (newAttrKey && newAttrValue) {
      setFormData(prev => ({
        ...prev,
        attributes: {
          ...prev.attributes,
          [newAttrKey]: newAttrValue
        }
      }));
      setNewAttrKey('');
      setNewAttrValue('');
    }
  };

  const handleRemoveAttribute = (key) => {
    const newAttrs = { ...formData.attributes };
    delete newAttrs[key];
    setFormData(prev => ({ ...prev, attributes: newAttrs }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (contact) {
        await updateContact(contact.id, formData);
      } else {
        await createContact(formData);
      }
      onSuccess();
    } catch (error) {
      alert('Failed to save contact');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
        <button 
          onClick={onBack}
          type="button"
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300"
        >
          <ArrowLeft size={16} /> Cancel
        </button>
        <h2 className="text-sm font-semibold">{contact ? 'Edit Contact' : 'New Contact'}</h2>
        <div className="w-16"></div> {/* Spacer for centering */}
      </div>

      <form onSubmit={handleSubmit} className="p-4 overflow-y-auto flex-1 space-y-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Name *</label>
          <input
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Company</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
          <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Dynamic Attributes (e.g. Industry, Tags)</label>
          
          {Object.entries(formData.attributes).map(([key, value]) => (
            <div key={key} className="flex gap-2 mb-2 items-center">
              <div className="flex-1 bg-gray-50 dark:bg-gray-800 px-2 py-1.5 rounded border border-gray-200 dark:border-gray-700 text-sm">
                <span className="font-semibold">{key}:</span> {value}
              </div>
              <button 
                type="button" 
                onClick={() => handleRemoveAttribute(key)}
                className="text-red-500 p-1 hover:bg-red-50 rounded"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}

          <div className="flex gap-2 mt-2">
            <input
              type="text"
              placeholder="Name (e.g. Stage)"
              value={newAttrKey}
              onChange={(e) => setNewAttrKey(e.target.value)}
              className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-700 rounded-md text-sm bg-white dark:bg-gray-800"
            />
            <input
              type="text"
              placeholder="Value (e.g. Series A)"
              value={newAttrValue}
              onChange={(e) => setNewAttrValue(e.target.value)}
              className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-700 rounded-md text-sm bg-white dark:bg-gray-800"
            />
            <button 
              type="button" 
              onClick={handleAddAttribute}
              className="p-1.5 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="pt-4 pb-8">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
          >
            <Save size={16} />
            {isSubmitting ? 'Saving...' : 'Save Contact'}
          </button>
        </div>
      </form>
    </div>
  );
}
