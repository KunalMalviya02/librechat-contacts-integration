import useSWR from 'swr';
import { useState, useCallback } from 'react';

const fetcher = (url) => fetch(url).then((res) => res.json());

export function useContacts() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const limit = 50;

  // Fetch contacts with SWR
  const { data, error, mutate, isLoading } = useSWR(
    `/api/contacts?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    fetcher,
    { keepPreviousData: true }
  );

  const createContact = useCallback(async (contactData) => {
    const response = await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactData),
    });
    if (response.ok) {
      mutate();
      return await response.json();
    }
    throw new Error('Failed to create contact');
  }, [mutate]);

  const updateContact = useCallback(async (id, contactData) => {
    const response = await fetch(`/api/contacts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactData),
    });
    if (response.ok) {
      mutate();
      return await response.json();
    }
    throw new Error('Failed to update contact');
  }, [mutate]);

  const deleteContact = useCallback(async (id) => {
    const response = await fetch(`/api/contacts/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      mutate();
      return true;
    }
    throw new Error('Failed to delete contact');
  }, [mutate]);

  const uploadCSV = useCallback(async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/contacts/upload', {
      method: 'POST',
      body: formData,
    });
    
    if (response.ok) {
      mutate(); // Refresh the list
      return await response.json();
    }
    throw new Error('Failed to upload CSV');
  }, [mutate]);

  return {
    contacts: data?.contacts || [],
    total: data?.total || 0,
    pages: data?.pages || 1,
    page,
    setPage,
    search,
    setSearch,
    isLoading,
    isError: error,
    createContact,
    updateContact,
    deleteContact,
    uploadCSV
  };
}
