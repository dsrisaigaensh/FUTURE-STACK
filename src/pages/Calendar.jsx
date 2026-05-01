import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FaCalendarAlt, FaBriefcase, FaCode } from 'react-icons/fa';
import { opportunitiesAPI } from '../services/apiService';
import Navbar from '../components/common/Navbar';

export default function Calendar() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());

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

  const internships = opportunities.filter(o => o.category === 'internship');
  const hackathons = opportunities.filter(o => o.category === 'hackathon');

  // Get next 30 days of deadlines
  const deadlines = opportunities
    .filter(o => o.deadline)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
    .slice(0, 10);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">Calendar</h1>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900 rounded border border-gray-800 p-6">
            <p className="text-gray-400 text-sm">Total Deadlines</p>
            <p className="text-3xl font-bold">{opportunities.length}</p>
          </div>
          <div className="bg-gray-900 rounded border border-gray-800 p-6">
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <FaBriefcase /> Internships
            </p>
            <p className="text-3xl font-bold text-blue-400">{internships.length}</p>
          </div>
          <div className="bg-gray-900 rounded border border-gray-800 p-6">
            <p className="text-gray-400 text-sm flex items-center gap-2">
              <FaCode /> Hackathons
            </p>
            <p className="text-3xl font-bold text-green-400">{hackathons.length}</p>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-gray-900 rounded border border-gray-800 p-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <FaCalendarAlt /> Upcoming Deadlines
          </h2>
          <div className="space-y-3">
            {deadlines.length === 0 ? (
              <p className="text-gray-400">No upcoming deadlines</p>
            ) : (
              deadlines.map(opp => {
                const deadline = new Date(opp.deadline);
                const today = new Date();
                const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));

                return (
                  <div key={opp._id} className="flex items-center justify-between bg-gray-800 p-4 rounded border border-gray-700">
                    <div className="flex-1">
                      <p className="font-semibold text-white">{opp.title}</p>
                      <p className="text-sm text-gray-400">
                        {deadline.toLocaleDateString()} {daysLeft > 0 ? `(${daysLeft} days left)` : '(Overdue)'}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded text-xs font-medium ${
                        opp.category === 'internship' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                      }`}>
                        {opp.category}
                      </span>
                      <span className={`px-3 py-1 rounded text-xs font-medium ${
                        opp.status === 'selected' ? 'bg-green-500/20 text-green-400' :
                        opp.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {opp.status}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
