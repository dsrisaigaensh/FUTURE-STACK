import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { opportunitiesAPI } from '../services/apiService';
import Navbar from '../components/common/Navbar';

export default function Reports() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      const data = await opportunitiesAPI.getAll();
      setOpportunities(data.data.data || []);
    } catch (error) {
      toast.error('Failed to load opportunities');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black flex items-center justify-center"><p className="text-white">Loading...</p></div>
      </>
    );
  }

  const stats = {
    total: opportunities.length,
    applied: opportunities.filter(o => o.status === 'applied').length,
    shortlisted: opportunities.filter(o => o.status === 'shortlisted').length,
    selected: opportunities.filter(o => o.status === 'selected').length,
    rejected: opportunities.filter(o => o.status === 'rejected').length,
    internships: opportunities.filter(o => o.category === 'internship').length,
    hackathons: opportunities.filter(o => o.category === 'hackathon').length,
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">Reports</h1>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Total</p>
            <p className="text-3xl font-bold">{stats.total}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Applied</p>
            <p className="text-3xl font-bold text-yellow-500">{stats.applied}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Shortlisted</p>
            <p className="text-3xl font-bold text-blue-500">{stats.shortlisted}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Selected</p>
            <p className="text-3xl font-bold text-green-500">{stats.selected}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Rejected</p>
            <p className="text-3xl font-bold text-red-500">{stats.rejected}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Internships</p>
            <p className="text-3xl font-bold text-indigo-500">{stats.internships}</p>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gray-900 rounded border border-gray-800 p-8">
          <h2 className="text-2xl font-bold mb-6">Summary</h2>
          <div className="space-y-4 text-gray-300">
            <div className="flex justify-between">
              <span>Success Rate:</span>
              <span className="font-semibold">{stats.total > 0 ? Math.round((stats.selected / stats.total) * 100) : 0}%</span>
            </div>
            <div className="flex justify-between">
              <span>Application Rate:</span>
              <span className="font-semibold">{stats.total > 0 ? Math.round((stats.applied / stats.total) * 100) : 0}%</span>
            </div>
            <div className="flex justify-between">
              <span>Rejection Rate:</span>
              <span className="font-semibold">{stats.total > 0 ? Math.round((stats.rejected / stats.total) * 100) : 0}%</span>
            </div>
            <div className="flex justify-between pt-4 border-t border-gray-700">
              <span>Internship Applications:</span>
              <span className="font-semibold">{stats.internships}</span>
            </div>
            <div className="flex justify-between">
              <span>Hackathon Applications:</span>
              <span className="font-semibold">{stats.hackathons}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
