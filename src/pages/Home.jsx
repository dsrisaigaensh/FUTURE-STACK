import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiArrowRight, FiBriefcase, FiCode, FiActivity, FiFileText, FiCalendar } from 'react-icons/fi';

export default function Home() {
  const navigate = useNavigate();
  const { token } = useAuth();

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-gray-800 bg-black/50 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="font-bold text-black text-xl">F</span>
            </div>
            <span className="text-xl font-bold">FutureTracker</span>
          </div>

          <div className="flex items-center gap-4">
            {token ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="px-6 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
              >
                Go to Dashboard
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="px-4 py-2 text-gray-300 hover:text-white transition"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-6 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative min-h-screen flex flex-col justify-center pt-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight">
            Build Your Future, <br />
            <span className="text-gray-400">One Opportunity at a Time</span>
          </h1>

          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            The all-in-one workspace for students and developers to track internships,
            manage hackathons, and visualize career progress.
          </p>

          <div className="flex items-center justify-center gap-4">
            {token ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="px-8 py-4 bg-white hover:bg-gray-100 text-black rounded-xl font-semibold text-lg transition flex items-center justify-center gap-2"
              >
                Go to Dashboard
                <FiArrowRight />
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/register')}
                  className="px-8 py-4 bg-white hover:bg-gray-100 text-black rounded-xl font-semibold text-lg transition flex items-center justify-center gap-2"
                >
                  Get Started Free
                  <FiArrowRight />
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-8 py-4 border border-white/20 hover:border-white/40 text-white rounded-xl font-semibold text-lg transition"
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </main>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-6 py-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Everything you need to succeed</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Stop using spreadsheets. FutureTracker gives you a powerful, dedicated environment
            to manage your career growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: <FiBriefcase className="w-6 h-6" />,
              title: "Internship Tracker",
              desc: "Keep track of applications, deadlines, and interview stages in one organized board."
            },
            {
              icon: <FiCode className="w-6 h-6" />,
              title: "Hackathon Manager",
              desc: "Manage teams, project ideas, and submission deadlines for your next hackathon."
            },
            {
              icon: <FiActivity className="w-6 h-6" />,
              title: "Progress Analytics",
              desc: "Visualize your application rates and success metrics with beautiful charts."
            },
            {
              icon: <FiFileText className="w-6 h-6" />,
              title: "Document Vault",
              desc: "Store resumes, cover letters, and transcripts links to specific opportunities."
            },
            {
              icon: <FiCalendar className="w-6 h-6" />,
              title: "Smart Calendar",
              desc: "Never miss a deadline. Visualize events and interview dates in a unified view."
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl border border-gray-800 bg-gray-900 hover:bg-gray-800 transition duration-300"
            >
              <div className="text-blue-400 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-400">
          <p>&copy; 2024 FutureTracker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
