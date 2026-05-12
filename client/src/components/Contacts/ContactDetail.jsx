import React from 'react';
import { ArrowLeft, UserCircle, Briefcase, Mail, FileText, Tag, Edit, Trash2 } from 'lucide-react';
import { useContacts } from '../../hooks/useContacts';

export default function ContactDetail({ contact, onBack, onEdit }) {
  const { deleteContact } = useContacts();

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        await deleteContact(contact.id);
        onBack();
      } catch (error) {
        alert('Failed to delete contact');
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
        <button 
          onClick={onBack}
          className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="flex gap-2">
          <button onClick={onEdit} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-500">
            <Edit size={16} />
          </button>
          <button onClick={handleDelete} className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md text-red-500">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="p-6 overflow-y-auto">
        <div className="flex flex-col items-center mb-6">
          <UserCircle className="w-20 h-20 text-gray-300 mb-3" />
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 text-center">{contact.name}</h2>
          {contact.role && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{contact.role}</p>}
        </div>

        <div className="space-y-4">
          {contact.company && (
            <div className="flex items-start gap-3">
              <Briefcase className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Company</p>
                <p className="text-sm text-gray-900 dark:text-gray-100">{contact.company}</p>
              </div>
            </div>
          )}

          {contact.email && (
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email</p>
                <a href={`mailto:${contact.email}`} className="text-sm text-blue-500 hover:underline">{contact.email}</a>
              </div>
            </div>
          )}

          {contact.notes && (
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Notes</p>
                <p className="text-sm text-gray-900 dark:text-gray-100 whitespace-pre-wrap">{contact.notes}</p>
              </div>
            </div>
          )}

          {/* Dynamic Attributes */}
          {contact.attributes && Object.keys(contact.attributes).length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
              <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
                <Tag size={16} /> Additional Information
              </h3>
              <div className="space-y-3">
                {Object.entries(contact.attributes).map(([key, value]) => (
                  <div key={key}>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{key}</p>
                    <p className="text-sm text-gray-900 dark:text-gray-100">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
