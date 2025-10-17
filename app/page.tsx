'use client';

import { useState } from 'react';
import { Search, CheckCircle, XCircle, Loader } from 'lucide-react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('domain');

  const checkAvailability = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch('/api/check-all', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ term: searchTerm })
      });
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-gray-900">NameCheckTool</h1>
          <p className="text-gray-600 mt-2">Check domain, social media & business name availability</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Search Box */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && checkAvailability()}
              placeholder="Enter name to check (e.g., 'mycompany')"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={checkAvailability}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? <Loader className="animate-spin" size={20} /> : <Search size={20} />}
              Check
            </button>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div className="space-y-6">
            {/* Domain Results */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Domain Availability</h2>
              <div className="space-y-3">
                {results.domains?.map((domain, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="font-medium">{domain.name}</span>
                    {domain.available ? (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle size={20} />
                        <span>Available</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-red-600">
                        <XCircle size={20} />
                        <span>Taken</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media Results */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Social Media Availability</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {results.social?.map((platform, idx) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded">
                    <p className="font-medium text-sm">{platform.name}</p>
                    {platform.available ? (
                      <div className="flex items-center gap-1 text-green-600 text-sm mt-1">
                        <CheckCircle size={16} />
                        <span>Available</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-red-600 text-sm mt-1">
                        <XCircle size={16} />
                        <span>Taken</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Business Name Results */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">Business Name Availability</h2>
              <div className="space-y-3">
                {results.business?.map((country, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                    <span className="font-medium">{country.country}</span>
                    {country.available ? (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle size={20} />
                        <span>Available</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-red-600">
                        <XCircle size={20} />
                        <span>Registered</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Ad Space */}
        <div className="mt-12 bg-gray-100 rounded-lg p-8 text-center text-gray-500">
          <p>Advertisement Space</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-12 py-6">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p>&copy; 2024 NameCheckTool. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

