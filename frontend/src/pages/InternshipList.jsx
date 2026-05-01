import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import { opportunitiesAPI } from '../services/apiService';
import Navbar from '../components/common/Navbar';

export default function InternshipList() {
  const navigate = useNavigate();
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchInternships();
  }, []);

  const fetchInternships = async () => {
    try {
      setLoading(true);
      const data = await opportunitiesAPI.getAll();
      const internships = (data.data.data || []).filter(opp => opp.category === 'internship');
      setOpportunities(internships);
    } catch (error) {
      toast.error('Failed to load internships');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await opportunitiesAPI.delete(id);
        setOpportunities(opportunities.filter(opp => opp._id !== id));
        toast.success('Deleted successfully');
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const filteredOpps = opportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (opp.description && opp.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || opp.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black flex items-center justify-center"><p className="text-white">Loading...</p></div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">Internships</h1>
            <p className="text-gray-400">Track your internship applications</p>
          </div>
          <button
            onClick={() => navigate('/add')}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded flex items-center gap-2"
          >
            <FaPlus /> Add Internship
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-gray-900 rounded border border-gray-800 p-4 mb-8">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Search by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded text-white focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="applied">Applied</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="selected">Selected</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div className="mt-2 text-sm text-gray-400">
            Showing {filteredOpps.length} of {opportunities.length} internships
          </div>
        </div>

        {/* Table */}
        <div className="bg-gray-900 rounded border border-gray-800 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-800 border-b border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left">Title</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Deadline</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOpps.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-gray-400">
                    No internships found
                  </td>
                </tr>
              ) : (
                filteredOpps.map((opp) => (
                  <tr key={opp._id} className="border-b border-gray-800 hover:bg-gray-800">
                    <td className="px-6 py-4">{opp.title}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded text-sm ${
                        opp.status === 'selected' ? 'bg-green-500/20 text-green-400' :
                        opp.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                        opp.status === 'shortlisted' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {opp.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">{new Date(opp.deadline).toLocaleDateString()}</td>
                    <td className="px-6 py-4 space-x-2">
                      <button
                        onClick={() => navigate(`/edit/${opp._id}`)}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(opp._id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
