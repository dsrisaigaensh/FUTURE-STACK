import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { opportunitiesAPI } from '../services/apiService';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaPlus, FaEdit, FaTrash, FaBriefcase, FaCode, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import Navbar from '../components/common/Navbar';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [opportunities, setOpportunities] = useState([]);
  const [analytics, setAnalytics] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [oppData, analyticsData] = await Promise.all([
        opportunitiesAPI.getAll(),
        opportunitiesAPI.getAnalytics(),
      ]);
      setOpportunities(oppData.data.data || []);
      setAnalytics(analyticsData.data.data || {});
    } catch (error) {
      toast.error('Failed to load data');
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

  // Get upcoming deadlines (next 5)
  const upcomingDeadlines = opportunities
    .filter(o => o.deadline)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 5);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black flex items-center justify-center">
          <p className="text-white">Loading...</p>
        </div>
      </>
    );
  }

  const stats = {
    total: opportunities.length,
    internships: opportunities.filter(o => o.category === 'internship').length,
    hackathons: opportunities.filter(o => o.category === 'hackathon').length,
    shortlisted: opportunities.filter(o => o.status === 'shortlisted').length,
    selected: opportunities.filter(o => o.status === 'selected').length,
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back, {user?.name}!</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 hover:border-gray-700 transition">
            <p className="text-gray-400 text-sm mb-2">Total</p>
            <p className="text-3xl font-bold">{stats.total}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 hover:border-gray-700 transition">
            <div className="flex items-center gap-2 mb-2">
              <FaBriefcase className="text-blue-500" />
              <p className="text-gray-400 text-sm">Internships</p>
            </div>
            <p className="text-3xl font-bold text-blue-500">{stats.internships}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 hover:border-gray-700 transition">
            <div className="flex items-center gap-2 mb-2">
              <FaCode className="text-green-500" />
              <p className="text-gray-400 text-sm">Hackathons</p>
            </div>
            <p className="text-3xl font-bold text-green-500">{stats.hackathons}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 hover:border-gray-700 transition">
            <div className="flex items-center gap-2 mb-2">
              <FaCheckCircle className="text-yellow-500" />
              <p className="text-gray-400 text-sm">Shortlisted</p>
            </div>
            <p className="text-3xl font-bold text-yellow-500">{stats.shortlisted}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 hover:border-gray-700 transition">
            <div className="flex items-center gap-2 mb-2">
              <FaCheckCircle className="text-green-500" />
              <p className="text-gray-400 text-sm">Selected</p>
            </div>
            <p className="text-3xl font-bold text-green-500">{stats.selected}</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Upcoming Deadlines */}
          <div className="lg:col-span-2 bg-gray-900 rounded-lg border border-gray-800 p-6">
            <h2 className="text-xl font-bold mb-4">Upcoming Deadlines</h2>
            {upcomingDeadlines.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No upcoming deadlines</p>
            ) : (
              <div className="space-y-3">
                {upcomingDeadlines.map(opp => {
                  const deadline = new Date(opp.deadline);
                  const today = new Date();
                  const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));

                  return (
                    <div key={opp._id} className="flex items-between justify-between bg-gray-800 p-4 rounded border border-gray-700 hover:border-gray-600 transition">
                      <div className="flex-1">
                        <p className="font-semibold text-white">{opp.title}</p>
                        <p className="text-sm text-gray-400 mt-1">
                          {deadline.toLocaleDateString()} {daysLeft > 0 ? `• ${daysLeft} days left` : '• Overdue'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded text-xs font-medium ${
                          opp.category === 'internship' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                        }`}>
                          {opp.category}
                        </span>
                        <span className={`px-3 py-1 rounded text-xs font-medium ${
                          opp.status === 'selected' ? 'bg-green-500/20 text-green-400' :
                          opp.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                          opp.status === 'shortlisted' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {opp.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-gray-900 rounded-lg border border-gray-800 p-6 h-fit">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button
                onClick={() => navigate('/add')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition"
              >
                <FaPlus /> Add Opportunity
              </button>
              <button
                onClick={() => navigate('/status-board')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-medium transition"
              >
                View Status Board
              </button>
              <button
                onClick={() => navigate('/calendar')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-medium transition"
              >
                View Calendar
              </button>
              <button
                onClick={() => navigate('/analytics')}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-medium transition"
              >
                View Analytics
              </button>
            </div>
          </div>
        </div>

        {/* Recent Opportunities */}
        <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
          <div className="p-6 border-b border-gray-800">
            <h2 className="text-xl font-bold">Recent Opportunities</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800 border-b border-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Title</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Category</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Deadline</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {opportunities.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-400">
                      No opportunities yet. Create one to get started!
                    </td>
                  </tr>
                ) : (
                  opportunities.slice(0, 10).map((opp) => (
                    <tr key={opp._id} className="border-b border-gray-800 hover:bg-gray-800/50 transition">
                      <td className="px-6 py-4 text-sm">{opp.title}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded text-xs font-medium ${
                          opp.category === 'internship' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                        }`}>
                          {opp.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded text-xs font-medium ${
                          opp.status === 'selected' ? 'bg-green-500/20 text-green-400' :
                          opp.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                          opp.status === 'shortlisted' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {opp.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-400">{new Date(opp.deadline).toLocaleDateString()}</td>
                      <td className="px-6 py-4 space-x-2 flex">
                        <button
                          onClick={() => navigate(`/edit/${opp._id}`)}
                          className="text-blue-400 hover:text-blue-300 transition"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(opp._id)}
                          className="text-red-400 hover:text-red-300 transition"
                          title="Delete"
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
      </main>
    </div>
  );
}
