import React, { useState } from 'react';
import { useWalletClient } from 'wagmi';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  Shield, 
  Lock, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  ExternalLink,
  Copy,
  Hash,
  Calendar
} from 'lucide-react';

const protectedVideos = [
  {
    id: 1,
    title: 'Product Launch Video',
    hash: '0xabc123...def456',
    timestamp: '2024-01-15 14:30:22',
    status: 'Secured',
    txHash: '0x789xyz...uvw123',
    ipfsHash: 'QmX7Rg2dY...',
  },
  {
    id: 2,
    title: 'Brand Story Animation',
    hash: '0xdef789...ghi012',
    timestamp: '2024-01-12 09:15:45',
    status: 'Secured',
    txHash: '0x456abc...rst789',
    ipfsHash: 'QmY8Sg3eZ...',
  },
  {
    id: 3,
    title: 'Tutorial Series Intro',
    hash: '0xghi345...jkl678',
    timestamp: '2024-01-10 16:22:33',
    status: 'Pending',
    txHash: null,
    ipfsHash: null,
  },
];

export function IPProtection({ user }) {
  const { data: walletClient } = useWalletClient();
  const { createSession } = usePaymentContext();
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isProtecting, setIsProtecting] = useState(false);

  const handleProtectIP = async (videoId) => {
    if (!walletClient) {
      alert('Please connect your wallet first');
      return;
    }

    setIsProtecting(true);
    
    try {
      // Simulate IP protection process
      await createSession();
      
      // Update video status (in real app, this would be handled by backend)
      setTimeout(() => {
        setIsProtecting(false);
        alert('IP protection initiated! Transaction will be confirmed shortly.');
      }, 2000);
    } catch (error) {
      console.error('IP Protection failed:', error);
      setIsProtecting(false);
      alert('IP protection failed. Please try again.');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // In a real app, you'd show a toast notification
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center space-x-3">
          <Shield className="w-8 h-8 text-green-400" />
          <span>IP Protection</span>
        </h1>
        <p className="text-slate-400 mt-2">
          Secure your video content with blockchain-based ownership and provenance.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">18</p>
              <p className="text-slate-400">Protected Videos</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">3</p>
              <p className="text-slate-400">Pending Protection</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
              <Lock className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">$0.12</p>
              <p className="text-slate-400">Avg. Protection Cost</p>
            </div>
          </div>
        </div>
      </div>

      {/* Protected Videos List */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Your Protected Content</h2>
          <button className="btn-primary">
            Protect New Video
          </button>
        </div>
        
        <div className="space-y-4">
          {protectedVideos.map((video) => (
            <div key={video.id} className="border border-slate-700 rounded-lg p-4 hover:bg-slate-800/30 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-medium text-white">{video.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      video.status === 'Secured' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {video.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-400">
                    <div className="flex items-center space-x-2">
                      <Hash className="w-4 h-4" />
                      <span>Hash: {video.hash}</span>
                      <button 
                        onClick={() => copyToClipboard(video.hash)}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Protected: {video.timestamp}</span>
                    </div>
                    
                    {video.txHash && (
                      <div className="flex items-center space-x-2">
                        <ExternalLink className="w-4 h-4" />
                        <a 
                          href={`https://basescan.org/tx/${video.txHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300"
                        >
                          View Transaction
                        </a>
                      </div>
                    )}
                    
                    {video.ipfsHash && (
                      <div className="flex items-center space-x-2">
                        <ExternalLink className="w-4 h-4" />
                        <a 
                          href={`https://ipfs.io/ipfs/${video.ipfsHash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300"
                        >
                          View on IPFS
                        </a>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {video.status === 'Pending' && (
                    <button
                      onClick={() => handleProtectIP(video.id)}
                      disabled={isProtecting || !walletClient}
                      className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-slate-600 text-white rounded-lg text-sm font-medium transition-colors"
                    >
                      {isProtecting ? 'Processing...' : 'Complete Protection'}
                    </button>
                  )}
                  
                  <button
                    onClick={() => setSelectedVideo(video)}
                    className="px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div className="card">
        <h2 className="text-xl font-semibold text-white mb-6">How IP Protection Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Hash className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="font-semibold text-white mb-2">1. Content Hashing</h3>
            <p className="text-sm text-slate-400">
              Your video is processed to create a unique cryptographic hash that serves as a digital fingerprint.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="font-semibold text-white mb-2">2. Blockchain Recording</h3>
            <p className="text-sm text-slate-400">
              The hash and metadata are recorded on the Base blockchain with an immutable timestamp.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="font-semibold text-white mb-2">3. Proof of Ownership</h3>
            <p className="text-sm text-slate-400">
              You receive verifiable proof of creation and ownership that can be used for legal protection.
            </p>
          </div>
        </div>
      </div>

      {/* Video Details Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-dark-surface border border-slate-700 rounded-xl max-w-2xl w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">IP Protection Details</h2>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Video Title</label>
                  <p className="text-white">{selectedVideo.title}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Content Hash</label>
                  <div className="flex items-center space-x-2">
                    <code className="bg-slate-700 px-3 py-2 rounded font-mono text-sm text-white flex-1">
                      {selectedVideo.hash}
                    </code>
                    <button 
                      onClick={() => copyToClipboard(selectedVideo.hash)}
                      className="p-2 bg-slate-600 hover:bg-slate-500 text-white rounded transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Protection Status</label>
                  <div className="flex items-center space-x-2">
                    {selectedVideo.status === 'Secured' ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-yellow-400" />
                    )}
                    <span className="text-white">{selectedVideo.status}</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">Timestamp</label>
                  <p className="text-white">{selectedVideo.timestamp}</p>
                </div>
                
                {selectedVideo.txHash && (
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">Transaction Hash</label>
                    <div className="flex items-center space-x-2">
                      <code className="bg-slate-700 px-3 py-2 rounded font-mono text-sm text-white flex-1">
                        {selectedVideo.txHash}
                      </code>
                      <a 
                        href={`https://basescan.org/tx/${selectedVideo.txHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                )}
                
                {selectedVideo.ipfsHash && (
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1">IPFS Hash</label>
                    <div className="flex items-center space-x-2">
                      <code className="bg-slate-700 px-3 py-2 rounded font-mono text-sm text-white flex-1">
                        {selectedVideo.ipfsHash}
                      </code>
                      <a 
                        href={`https://ipfs.io/ipfs/${selectedVideo.ipfsHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-purple-500 hover:bg-purple-600 text-white rounded transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button className="flex-1 btn-outline">
                  Generate Certificate
                </button>
                <button className="btn-primary">
                  Download Proof
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}