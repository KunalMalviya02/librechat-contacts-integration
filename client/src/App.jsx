import React from 'react';
import ContactSidebar from './components/Contacts/ContactSidebar';

function App() {
  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-800">
      <ContactSidebar />
      <div className="flex-1 flex items-center justify-center text-gray-500">
        <h1>LibreChat Main Chat Area Placeholder</h1>
      </div>
    </div>
  );
}

export default App;
