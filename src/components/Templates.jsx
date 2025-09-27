import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Play, 
  Star, 
  Clock, 
  Download,
  Eye
} from 'lucide-react';

const categories = [
  'All', 'Business', 'Marketing', 'Social Media', 'Education', 'Entertainment'
];

const templates = [
  {
    id: 1,
    title: 'Product Launch Video',
    category: 'Marketing',
    thumbnail: '/api/placeholder/320/180',
    duration: '2:30',
    rating: 4.8,
    uses: 1240,
    tags: ['Product', 'Launch', 'Professional'],
    description: 'Perfect for showcasing new products with dynamic animations and compelling narratives.',
  },
  {
    id: 2,
    title: 'Social Media Story',
    category: 'Social Media',
    thumbnail: '/api/placeholder/320/180',
    duration: '0:15',
    rating: 4.9,
    uses: 2100,
    tags: ['Instagram', 'Stories', 'Vertical'],
    description: 'Optimized for Instagram and TikTok with vertical format and trendy animations.',
  },
  {
    id: 3,
    title: 'Corporate Presentation',
    category: 'Business',
    thumbnail: '/api/placeholder/320/180',
    duration: '5:00',
    rating: 4.7,
    uses: 890,
    tags: ['Corporate', 'Presentation', 'Clean'],
    description: 'Professional template for business presentations and corporate communications.',
  },
  {
    id: 4,
    title: 'Tutorial Intro',
    category: 'Education',
    thumbnail: '/api/placeholder/320/180',
    duration: '1:00',
    rating: 4.6,
    uses: 1560,
    tags: ['Tutorial', 'Education', 'Intro'],
    description: 'Engaging intro template for educational content and tutorials.',
  },
  {
    id: 5,
    title: 'Event Promo',
    category: 'Marketing',
    thumbnail: '/api/placeholder/320/180',
    duration: '1:45',
    rating: 4.8,
    uses: 780,
    tags: ['Event', 'Promotion', 'Dynamic'],
    description: 'High-energy template for promoting events, conferences, and workshops.',
  },
  {
    id: 6,
    title: 'Brand Story',
    category: 'Business',
    thumbnail: '/api/placeholder/320/180',
    duration: '3:15',
    rating: 4.9,
    uses: 1120,
    tags: ['Brand', 'Story', 'Emotional'],
    description: 'Emotional storytelling template for brand narratives and company culture.',
  },
];

export function Templates() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Video Templates</h1>
        <p className="text-slate-400 mt-2">
          Choose from our collection of professional video templates to get started quickly.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-slate-400" />
          <select className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500">
            <option>All Durations</option>
            <option>Under 1 min</option>
            <option>1-3 min</option>
            <option>3+ min</option>
          </select>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedCategory === category
                ? 'bg-blue-500 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="card group cursor-pointer hover:shadow-lg transition-all">
            <div className="relative">
              <div className="relative bg-slate-700 rounded-lg aspect-video mb-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-purple-600/30 transition-all">
                  <Play className="w-8 h-8 text-white opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                </div>
                <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
                  {template.duration}
                </div>
                <div className="absolute top-2 left-2 bg-blue-500/20 backdrop-blur-sm px-2 py-1 rounded text-xs text-blue-400 border border-blue-500/30">
                  {template.category}
                </div>
              </div>
              
              <h3 className="font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                {template.title}
              </h3>
              
              <p className="text-sm text-slate-400 mb-3 line-clamp-2">
                {template.description}
              </p>
              
              <div className="flex items-center justify-between text-sm text-slate-400 mb-4">
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{template.rating}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>{template.uses}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {template.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 bg-slate-600 text-xs text-slate-300 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedTemplate(template)}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Use Template
                </button>
                <button className="p-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg transition-colors">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-dark-surface border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">{selectedTemplate.title}</h2>
                <button
                  onClick={() => setSelectedTemplate(null)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>
              
              <div className="relative bg-slate-700 rounded-lg aspect-video mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
                  <Play className="w-12 h-12 text-white" />
                </div>
                <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
                  {selectedTemplate.duration}
                </div>
              </div>
              
              <p className="text-slate-300 mb-6">{selectedTemplate.description}</p>
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4 text-sm text-slate-400">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>{selectedTemplate.rating} rating</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{selectedTemplate.uses} uses</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{selectedTemplate.duration}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button className="flex-1 btn-primary">
                  Start with Template
                </button>
                <button className="btn-outline">
                  Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}