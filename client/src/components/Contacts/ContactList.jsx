import React from 'react';
import { useContacts } from '../../hooks/useContacts';
import { UserCircle } from 'lucide-react';

export default function ContactList({ onSelect }) {
  const { contacts, isLoading, isError, total } = useContacts();

  if (isLoading) {
    return (
      <div className="flex justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (isError) {
    return <div className="p-4 text-red-500 text-sm text-center">Failed to load contacts.</div>;
  }

  if (contacts.length === 0) {
    return <div className="p-4 text-gray-500 text-sm text-center">No contacts found.</div>;
  }

  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-800">
      <div className="px-4 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/50">
        {total} {total === 1 ? 'Contact' : 'Contacts'}
      </div>
      {contacts.map((contact) => (
        <button
          key={contact.id}
          onClick={() => onSelect(contact)}
          className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-start gap-3"
        >
          <UserCircle className="w-10 h-10 text-gray-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
              {contact.name}
            </p>
            {contact.company && (
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                {contact.role ? `${contact.role} at ` : ''}{contact.company}
              </p>
            )}
            {contact.email && (
              <p className="text-xs text-blue-500 dark:text-blue-400 truncate mt-0.5">
                {contact.email}
              </p>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
