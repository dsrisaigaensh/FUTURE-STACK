import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { opportunitiesAPI } from '../services/apiService';
import Navbar from '../components/common/Navbar';

export default function StatusBoard() {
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

  const handleStatusChange = async (id, newStatus) => {
    try {
      const opp = opportunities.find(o => o._id === id);
      if (!opp) return;

      await opportunitiesAPI.update(id, { ...opp, status: newStatus });
      setOpportunities(opportunities.map(o =>
        o._id === id ? { ...o, status: newStatus } : o
      ));
      toast.success('Status updated!');
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this opportunity?')) {
      try {
        await opportunitiesAPI.delete(id);
        setOpportunities(opportunities.filter(o => o._id !== id));
        toast.success('Deleted successfully');
      } catch (error) {
        toast.error('Failed to delete');
      }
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

  const statuses = ['applied', 'shortlisted', 'selected', 'rejected'];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">Status Board</h1>

        {/* Kanban Board */}
        <div className="flex gap-6 overflow-x-auto pb-4">
          {statuses.map(status => {
            const statusOpps = opportunities.filter(o => o.status === status);
            return (
              <div key={status} className="flex-shrink-0 w-80">
                <div className="bg-gray-900 rounded border border-gray-800 p-4">
                  <h2 className="font-bold text-lg mb-4 capitalize text-gray-300">
                    {status} ({statusOpps.length})
                  </h2>
                  <div className="space-y-3">
                    {statusOpps.map(opp => (
                      <div key={opp._id} className="bg-gray-800 rounded p-3 border border-gray-700">
                        <p className="font-semibold text-white mb-2">{opp.title}</p>
                        <p className="text-sm text-gray-400 mb-3">{opp.description?.substring(0, 50)}...</p>
                        <div className="flex gap-2 text-xs">
                          <select
                            value={opp.status}
                            onChange={(e) => handleStatusChange(opp._id, e.target.value)}
                            className="flex-1 px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white"
                          >
                            {statuses.map(s => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          <button
                            onClick={() => handleDelete(opp._id)}
                            className="px-2 py-1 bg-red-600 hover:bg-red-700 rounded text-white"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
