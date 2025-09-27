import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  ShoppingCart,
  Crown,
  Play,
  Edit,
  BarChart3,
  Calendar
} from 'lucide-react';

const earnings = [
  { label: 'Today', amount: '$45.60', change: '+12%' },
  { label: 'This Week', amount: '$312.80', change: '+8%' },
  { label: 'This Month', amount: '$1,245.30', change: '+15%' },
  { label: 'All Time', amount: '$5,678.90', change: '+23%' },
];

const monetizedVideos = [
  {
    id: 1,
    title: 'Product Launch Video',
    price: '$29.99',
    sales: 42,
    revenue: '$1,259.58',
    type: 'One-time Purchase',
    status: 'Active',
  },
  {
    id: 2,
    title: 'Brand Story Animation',
    price: '$15.00/month',
    subscribers: 28,
    revenue: '$420.00',
    type: 'Subscription',
    status: 'Active',
  },
  {
    id: 3,
    title: 'Tutorial Series',
    price: '$49.99',
    sales: 16,
    revenue: '$799.84',
    type: 'Package',
    status: 'Active',
  },
];

export function Monetization({ user }) {
  const [selectedPricing, setSelectedPricing] = useState('one-time');
  const [videoPrice, setVideoPrice] = useState('');
  const [subscriptionPrice, setSubscriptionPrice] = useState('');
  const { createSession } = usePaymentContext();

  const handleCreateListing = async () => {
    try {
      await createSession();
      alert('Video listing created successfully!');
    } catch (error) {
      console.error('Failed to create listing:', error);
      alert('Failed to create listing. Please try again.');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center space-x-3">
          <DollarSign className="w-8 h-8 text-green-400" />
          <span>Monetization Dashboard</span>
        </h1>
        <p className="text-slate-400 mt-2">
          Track your earnings and manage your video monetization strategies.
        </p>
      </div>

      {/* Earnings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {earnings.map((earning, index) => (
          <div key={index} className="card">
            <div>
              <p className="text-slate-400 text-sm">{earning.label}</p>
              <p className="text-2xl font-bold text-white mt-1">{earning.amount}</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                <span className="text-green-400 text-sm font-medium">{earning.change}</span>
                <span className="text-slate-500 text-sm ml-1">vs previous</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create New Listing */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold text-white mb-6">Create New Listing</h2>
            
            {/* Pricing Type Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-3">Pricing Model</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'one-time', label: 'One-time Purchase', icon: ShoppingCart },
                  { id: 'subscription', label: 'Subscription', icon: Crown },
                  { id: 'package', label: 'Package Deal', icon: BarChart3 },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setSelectedPricing(id)}
                    className={`p-4 rounded-lg border text-center transition-all ${
                      selectedPricing === id
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-slate-600 hover:border-slate-500'
                    }`}
                  >
                    <Icon className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                    <p className="text-sm font-medium text-white">{label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Pricing Configuration */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Video Title</label>
                <input
                  type="text"
                  placeholder="Enter video title..."
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {selectedPricing === 'one-time' && (
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">$</span>
                    <input
                      type="number"
                      value={videoPrice}
                      onChange={(e) => setVideoPrice(e.target.value)}
                      placeholder="29.99"
                      className="w-full pl-8 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              {selectedPricing === 'subscription' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Monthly Price</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">$</span>
                      <input
                        type="number"
                        value={subscriptionPrice}
                        onChange={(e) => setSubscriptionPrice(e.target.value)}
                        placeholder="15.00"
                        className="w-full pl-8 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Billing Cycle</label>
                    <select className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                      <option>Monthly</option>
                      <option>Quarterly</option>
                      <option>Yearly</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                <textarea
                  placeholder="Describe your video content and what buyers will get..."
                  rows={3}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">License Type</label>
                <select className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                  <option>Standard License</option>
                  <option>Extended License</option>
                  <option>Exclusive License</option>
                  <option>Custom License</option>
                </select>
              </div>

              <button
                onClick={handleCreateListing}
                className="w-full btn-primary"
              >
                Create Listing
              </button>
            </div>
          </div>
        </div>

        {/* Analytics & Tips */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Total Videos</span>
                <span className="text-white font-medium">24</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Monetized</span>
                <span className="text-white font-medium">8</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Avg. Price</span>
                <span className="text-white font-medium">$32.50</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Conversion Rate</span>
                <span className="text-green-400 font-medium">3.2%</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Pricing Tips</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                <p className="text-sm text-slate-300">
                  Research competitor pricing for similar content
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                <p className="text-sm text-slate-300">
                  Consider offering bundle discounts for multiple videos
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                <p className="text-sm text-slate-300">
                  Start with lower prices to build reviews and reputation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monetized Videos */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Your Monetized Videos</h2>
          <button className="btn-outline">
            View Analytics
          </button>
        </div>
        
        <div className="space-y-4">
          {monetizedVideos.map((video) => (
            <div key={video.id} className="border border-slate-700 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-medium text-white">{video.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      video.status === 'Active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {video.status}
                    </span>
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs font-medium">
                      {video.type}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-slate-400">Price</p>
                      <p className="text-white font-medium">{video.price}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">
                        {video.type === 'Subscription' ? 'Subscribers' : 'Sales'}
                      </p>
                      <p className="text-white font-medium">
                        {video.subscribers || video.sales}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-400">Revenue</p>
                      <p className="text-green-400 font-medium">{video.revenue}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors">
                        <BarChart3 className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-slate-600 hover:bg-slate-500 text-white rounded transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-slate-600 hover:bg-slate-500 text-white rounded transition-colors">
                        <Play className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}