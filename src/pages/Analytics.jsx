import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { opportunitiesAPI } from '../services/apiService';
import Navbar from '../components/common/Navbar';

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const data = await opportunitiesAPI.getAnalytics();
      setAnalytics(data.data.data || {});
    } catch (error) {
      toast.error('Failed to load analytics');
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

  if (!analytics || analytics.total === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black text-white p-6">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-8">Analytics</h1>
            <div className="bg-gray-900 rounded border border-gray-800 p-8 text-center">
              <p className="text-gray-400">No opportunities yet. Create one to see analytics.</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  const statuses = analytics.statuses || {};
  const categories = analytics.categories || {};

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">Analytics</h1>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Total</p>
            <p className="text-3xl font-bold">{analytics.total || 0}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Applied</p>
            <p className="text-3xl font-bold text-yellow-500">{statuses.applied || 0}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Selected</p>
            <p className="text-3xl font-bold text-green-500">{statuses.selected || 0}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded border border-gray-800">
            <p className="text-gray-400 text-sm">Rejected</p>
            <p className="text-3xl font-bold text-red-500">{statuses.rejected || 0}</p>
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gray-900 rounded border border-gray-800 p-6">
            <h2 className="text-2xl font-bold mb-4">Status Distribution</h2>
            <div className="space-y-3">
              {Object.entries(statuses).map(([status, count]) => {
                const percentage = analytics.total ? Math.round((count / analytics.total) * 100) : 0;
                return (
                  <div key={status}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300 capitalize">{status}</span>
                      <span className="text-gray-400">{count} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded h-2">
                      <div
                        className={`h-2 rounded ${
                          status === 'applied' ? 'bg-yellow-500' :
                          status === 'selected' ? 'bg-green-500' :
                          status === 'rejected' ? 'bg-red-500' :
                          'bg-blue-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-gray-900 rounded border border-gray-800 p-6">
            <h2 className="text-2xl font-bold mb-4">Category Distribution</h2>
            <div className="space-y-3">
              {Object.entries(categories).map(([category, count]) => {
                const percentage = analytics.total ? Math.round((count / analytics.total) * 100) : 0;
                return (
                  <div key={category}>
                    <div className="flex justify-between mb-1">
                      <span className="text-gray-300 capitalize">{category}</span>
                      <span className="text-gray-400">{count} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded h-2">
                      <div
                        className={`h-2 rounded ${
                          category === 'internship' ? 'bg-blue-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Success Rate Card */}
        <div className="bg-gray-900 rounded border border-gray-800 p-6">
          <h2 className="text-2xl font-bold mb-4">Success Metrics</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gray-800 p-4 rounded">
              <p className="text-gray-400 text-sm mb-1">Success Rate</p>
              <p className="text-2xl font-bold text-green-400">
                {analytics.total > 0 ? Math.round((statuses.selected / analytics.total) * 100) : 0}%
              </p>
            </div>
            <div className="bg-gray-800 p-4 rounded">
              <p className="text-gray-400 text-sm mb-1">Application Rate</p>
              <p className="text-2xl font-bold text-yellow-400">
                {analytics.total > 0 ? Math.round((statuses.applied / analytics.total) * 100) : 0}%
              </p>
            </div>
            <div className="bg-gray-800 p-4 rounded">
              <p className="text-gray-400 text-sm mb-1">Rejection Rate</p>
              <p className="text-2xl font-bold text-red-400">
                {analytics.total > 0 ? Math.round((statuses.rejected / analytics.total) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
