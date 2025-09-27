import React, { useState } from 'react';
import { 
  Wand2, 
  Upload, 
  Play, 
  Download, 
  Settings, 
  Sparkles,
  FileText,
  Image,
  Music
} from 'lucide-react';

export function VideoCreator({ user }) {
  const [script, setScript] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedVideos, setGeneratedVideos] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState('professional');

  const styles = [
    { id: 'professional', name: 'Professional', description: 'Clean, corporate style' },
    { id: 'creative', name: 'Creative', description: 'Artistic and dynamic' },
    { id: 'minimal', name: 'Minimal', description: 'Simple and elegant' },
    { id: 'energetic', name: 'Energetic', description: 'Bold and vibrant' },
  ];

  const handleGenerateVideo = async () => {
    if (!script.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI video generation
    setTimeout(() => {
      const newVideos = [
        {
          id: Date.now() + 1,
          title: 'AI Generated Video 1',
          thumbnail: '/api/placeholder/320/180',
          duration: '1:45',
          style: selectedStyle,
        },
        {
          id: Date.now() + 2,
          title: 'AI Generated Video 2',
          thumbnail: '/api/placeholder/320/180',
          duration: '2:10',
          style: selectedStyle,
        },
        {
          id: Date.now() + 3,
          title: 'AI Generated Video 3',
          thumbnail: '/api/placeholder/320/180',
          duration: '1:55',
          style: selectedStyle,
        },
      ];
      setGeneratedVideos(newVideos);
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center space-x-3">
          <Wand2 className="w-8 h-8 text-blue-400" />
          <span>AI Video Creator</span>
        </h1>
        <p className="text-slate-400 mt-2">
          Transform your ideas into professional videos with AI assistance.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Script Input */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-4">
              <FileText className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">Script or Prompt</h3>
            </div>
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="Enter your video script or describe what you want to create... For example: 'Create a product demo video for a new fitness app, highlighting key features with energetic visuals and upbeat music.'"
              className="w-full h-32 bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
            />
            <div className="flex items-center justify-between mt-4">
              <span className="text-sm text-slate-400">
                {script.length} / 2000 characters
              </span>
              <button className="text-blue-400 hover:text-blue-300 text-sm">
                Use template
              </button>
            </div>
          </div>

          {/* Style Selection */}
          <div className="card">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-semibold text-white">Video Style</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {styles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setSelectedStyle(style.id)}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    selectedStyle === style.id
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-slate-600 hover:border-slate-500'
                  }`}
                >
                  <h4 className="font-medium text-white">{style.name}</h4>
                  <p className="text-sm text-slate-400 mt-1">{style.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Additional Options */}
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Additional Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-3 border border-slate-600 rounded-lg">
                <Image className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-sm font-medium text-white">Custom Images</p>
                  <p className="text-xs text-slate-400">Upload your assets</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 border border-slate-600 rounded-lg">
                <Music className="w-5 h-5 text-yellow-400" />
                <div>
                  <p className="text-sm font-medium text-white">Background Music</p>
                  <p className="text-xs text-slate-400">AI-selected audio</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 border border-slate-600 rounded-lg">
                <Settings className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-sm font-medium text-white">Duration</p>
                  <p className="text-xs text-slate-400">30s - 5min</p>
                </div>
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerateVideo}
            disabled={!script.trim() || isGenerating}
            className={`w-full py-4 rounded-lg font-semibold text-white transition-all ${
              !script.trim() || isGenerating
                ? 'bg-slate-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl'
            }`}
          >
            {isGenerating ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Generating Videos...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <Wand2 className="w-5 h-5" />
                <span>Generate AI Videos</span>
              </div>
            )}
          </button>
        </div>

        {/* Results Panel */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Generated Videos</h3>
            
            {generatedVideos.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-8 h-8 text-slate-500" />
                </div>
                <p className="text-slate-400">
                  Your AI-generated videos will appear here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {generatedVideos.map((video) => (
                  <div key={video.id} className="border border-slate-600 rounded-lg p-4">
                    <div className="relative bg-slate-700 rounded-lg aspect-video mb-3 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
                        {video.duration}
                      </div>
                    </div>
                    <h4 className="font-medium text-white mb-2">{video.title}</h4>
                    <div className="flex space-x-2">
                      <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-3 rounded text-sm font-medium transition-colors">
                        Edit
                      </button>
                      <button className="p-2 bg-slate-600 hover:bg-slate-500 text-white rounded transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Pro Tips</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                <p className="text-sm text-slate-300">
                  Be specific about your target audience and video purpose
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                <p className="text-sm text-slate-300">
                  Include key emotions or tone you want to convey
                </p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                <p className="text-sm text-slate-300">
                  Mention specific visual elements or scenes you envision
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}