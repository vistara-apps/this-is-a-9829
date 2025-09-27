import React from 'react';
import { 
  Video, 
  Clock, 
  Shield, 
  TrendingUp, 
  Play,
  Plus,
  BarChart3,
  Users
} from 'lucide-react';

const stats = [
  {
    label: 'Videos Created',
    value: '24',
    change: '+12%',
    icon: Video,
    color: 'text-blue-400',
  },
  {
    label: 'Hours Saved',
    value: '156',
    change: '+28%',
    icon: Clock,
    color: 'text-green-400',
  },
  {
    label: 'IP Protected',
    value: '18',
    change: '+6%',
    icon: Shield,
    color: 'text-purple-400',
  },
  {
    label: 'Revenue',
    value: '$2,340',
    change: '+15%',
    icon: TrendingUp,
    color: 'text-yellow-400',
  },
];

const recentVideos = [
  {
    id: 1,
    title: 'Product Launch Video',
    thumbnail: '/api/placeholder/160/90',
    duration: '2:45',
    status: 'Published',
    views: 1240,
  },
  {
    id: 2,
    title: 'Brand Story Animation',
    thumbnail: '/api/placeholder/160/90',
    duration: '1:30',
    status: 'Draft',
    views: 0,
  },
  {
    id: 3,
    title: 'Tutorial Series Intro',
    thumbnail: '/api/placeholder/160/90',
    duration: '0:45',
    status: 'IP Protected',
    views: 856,
  },
];

export function Dashboard({ user }) {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Welcome back! 👋</h1>
          <p className="text-slate-400 mt-2">
            Let's create something amazing with AI and blockchain technology.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <button className="btn-outline flex items-center space-x-2">
            <BarChart3 className="w-4 h-4" />
            <span>Analytics</span>
          </button>
          <button className="btn-primary flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Create Video</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <span className="text-green-400 text-sm font-medium">{stat.change}</span>
                    <span className="text-slate-500 text-sm ml-1">vs last month</span>
                  </div>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r from-slate-700 to-slate-600 flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Videos */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Recent Videos</h2>
          <button className="text-blue-400 hover:text-blue-300 transition-colors">
            View all
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentVideos.map((video) => (
            <div key={video.id} className="group cursor-pointer">
              <div className="relative bg-slate-700 rounded-lg overflow-hidden aspect-video mb-3">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
                  <Play className="w-8 h-8 text-white opacity-70 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
                  {video.duration}
                </div>
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    video.status === 'Published' ? 'bg-green-500/20 text-green-400' :
                    video.status === 'Draft' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-purple-500/20 text-purple-400'
                  }`}>
                    {video.status}
                  </span>
                </div>
              </div>
              <h3 className="font-medium text-white group-hover:text-blue-400 transition-colors">
                {video.title}
              </h3>
              <div className="flex items-center space-x-4 mt-1 text-sm text-slate-400">
                <span className="flex items-center space-x-1">
                  <Users className="w-3 h-3" />
                  <span>{video.views} views</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">AI Video Generator</h3>
          <p className="text-slate-400 mb-4">
            Transform your script into professional videos with our AI-powered generator.
          </p>
          <button className="btn-primary w-full">Start Creating</button>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold text-white mb-4">Protect Your IP</h3>
          <p className="text-slate-400 mb-4">
            Secure your content with blockchain-based ownership and provenance.
          </p>
          <button className="btn-outline w-full">Learn More</button>
        </div>
      </div>
    </div>
  );
}