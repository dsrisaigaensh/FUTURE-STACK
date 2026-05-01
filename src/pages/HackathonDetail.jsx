import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaArrowLeft, FaCalendar, FaExternalLinkAlt, FaEdit } from 'react-icons/fa';
import { opportunitiesAPI } from '../services/apiService';

export default function HackathonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hackathon, setHackathon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHackathon();
  }, [id]);

  const fetchHackathon = async () => {
    try {
      setLoading(true);
      const data = await opportunitiesAPI.getById(id);
      if (data.data && data.data.category === 'hackathon') {
        setHackathon(data.data);
      } else {
        toast.error('This is not a hackathon');
        navigate('/hackathons');
      }
    } catch (error) {
      toast.error('Failed to load hackathon');
      navigate('/hackathons');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-black flex items-center justify-center"><p className="text-white">Loading...</p></div>;
  }

  if (!hackathon) {
    return null;
  }

  const statusColors = {
    applied: 'bg-blue-500/20 text-blue-400',
    shortlisted: 'bg-yellow-500/20 text-yellow-400',
    selected: 'bg-green-500/20 text-green-400',
    rejected: 'bg-red-500/20 text-red-400',
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/hackathons')}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition"
        >
          <FaArrowLeft />
          Back to Hackathons
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-4">{hackathon.title}</h1>
              <div className="flex flex-wrap items-center gap-4">
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${statusColors[hackathon.status] || 'bg-gray-500/20 text-gray-400'}`}>
                  {hackathon.status?.charAt(0).toUpperCase() + hackathon.status?.slice(1)}
                </span>
                {hackathon.deadline && (
                  <span className="text-gray-400 flex items-center gap-2">
                    <FaCalendar size={14} />
                    {new Date(hackathon.deadline).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => navigate(`/edit/${id}`)}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded flex items-center gap-2 transition"
            >
              <FaEdit /> Edit
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {/* Description */}
          <div className="bg-gray-900 rounded border border-gray-800 p-6">
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            {hackathon.description ? (
              <p className="text-gray-300 whitespace-pre-wrap">{hackathon.description}</p>
            ) : (
              <p className="text-gray-500 italic">No description provided</p>
            )}
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900 rounded border border-gray-800 p-6">
              <h3 className="text-lg font-bold mb-4">Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 text-sm">Category</p>
                  <p className="text-white capitalize">{hackathon.category}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Status</p>
                  <p className="text-white capitalize">{hackathon.status}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Deadline</p>
                  <p className="text-white">
                    {hackathon.deadline ? new Date(hackathon.deadline).toLocaleDateString() : 'Not set'}
                  </p>
                </div>
              </div>
            </div>

            {/* Links */}
            <div className="bg-gray-900 rounded border border-gray-800 p-6">
              <h3 className="text-lg font-bold mb-4">Links</h3>
              {hackathon.link ? (
                <a
                  href={hackathon.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 flex items-center gap-2 transition"
                >
                  <FaExternalLinkAlt size={14} />
                  View Hackathon
                </a>
              ) : (
                <p className="text-gray-500 italic">No link provided</p>
              )}
            </div>
          </div>

          {/* Notes */}
          {hackathon.notes && (
            <div className="bg-gray-900 rounded border border-gray-800 p-6">
              <h3 className="text-lg font-bold mb-4">Notes</h3>
              <p className="text-gray-300 whitespace-pre-wrap">{hackathon.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
