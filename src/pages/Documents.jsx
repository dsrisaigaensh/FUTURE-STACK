import React from 'react';

export default function Documents() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Documents</h1>
        <div className="bg-gray-900 rounded border border-gray-800 p-8 text-center">
          <p className="text-gray-400 mb-4">Documents management is not available in the basic version.</p>
          <p className="text-gray-500 text-sm">Please use the Dashboard to manage your opportunities and deadlines.</p>
        </div>
      </div>
    </div>
  );
}
