import React, { useState, useRef } from 'react';
import { useContacts } from '../../hooks/useContacts';
import { ArrowLeft, UploadCloud, File, CheckCircle, AlertCircle } from 'lucide-react';

export default function CsvImport({ onBack, onSuccess }) {
  const { uploadCSV } = useContacts();
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && (selectedFile.type === 'text/csv' || selectedFile.name.endsWith('.csv'))) {
      setFile(selectedFile);
      setResult(null);
    } else {
      alert('Please select a valid CSV file.');
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    try {
      const response = await uploadCSV(file);
      setResult({
        success: true,
        totalInserted: response.totalInserted,
        errors: response.errors || []
      });
      setFile(null); // Clear selected file after success
    } catch (error) {
      setResult({
        success: false,
        message: error.message || 'Failed to upload CSV.'
      });
    } finally {
      setIsUploading(false);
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
        <h2 className="text-sm font-semibold">Import CSV</h2>
        <div className="w-16"></div>
      </div>

      <div className="p-6 flex flex-col items-center justify-center flex-1">
        {!result?.success && (
          <>
            <div 
              className={`w-full max-w-sm border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors ${
                file ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                accept=".csv" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileChange}
              />
              
              {file ? (
                <>
                  <File className="w-12 h-12 text-blue-500 mb-3" />
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{file.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{(file.size / 1024).toFixed(2)} KB</p>
                </>
              ) : (
                <>
                  <UploadCloud className="w-12 h-12 text-gray-400 mb-3" />
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Click to select CSV file</p>
                  <p className="text-xs text-gray-500 mt-1">Supports standard and dynamic columns</p>
                </>
              )}
            </div>

            <button
              onClick={handleUpload}
              disabled={!file || isUploading}
              className="mt-6 w-full max-w-sm bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors flex justify-center items-center gap-2"
            >
              {isUploading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Uploading & Processing...
                </>
              ) : (
                'Start Import'
              )}
            </button>
          </>
        )}

        {result && (
          <div className="w-full max-w-sm mt-4 p-4 rounded-md border text-sm flex flex-col items-center text-center">
            {result.success ? (
              <>
                <CheckCircle className="w-12 h-12 text-green-500 mb-2" />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Import Successful</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Successfully imported {result.totalInserted} contacts.
                </p>
                {result.errors && result.errors.length > 0 && (
                  <div className="mt-4 text-left w-full">
                    <p className="text-xs font-semibold text-amber-600 mb-1">Warnings ({result.errors.length}):</p>
                    <ul className="text-xs text-amber-600 list-disc pl-4 max-h-32 overflow-y-auto">
                      {result.errors.map((err, i) => <li key={i}>{err}</li>)}
                    </ul>
                  </div>
                )}
                <button 
                  onClick={onSuccess}
                  className="mt-4 text-blue-500 hover:underline text-sm font-medium"
                >
                  View Contacts
                </button>
              </>
            ) : (
              <>
                <AlertCircle className="w-12 h-12 text-red-500 mb-2" />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Import Failed</h3>
                <p className="text-red-500 mt-1">{result.message}</p>
                <button 
                  onClick={() => setResult(null)}
                  className="mt-4 text-blue-500 hover:underline text-sm font-medium"
                >
                  Try Again
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
