import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  Home, 
  Video, 
  Layout, 
  Shield, 
  DollarSign, 
  Settings,
  Sparkles,
  Zap
} from 'lucide-react';

const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'create', label: 'Create Video', icon: Video },
  { id: 'templates', label: 'Templates', icon: Layout },
  { id: 'ip-protection', label: 'IP Protection', icon: Shield },
  { id: 'monetization', label: 'Monetize', icon: DollarSign },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function AppShell({ children, activeSection, setActiveSection }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-dark-surface/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">BlockMedia Studio</h1>
              <p className="text-sm text-slate-400">Create & Own Your Content</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-600/10 px-3 py-2 rounded-lg border border-blue-500/20">
              <Zap className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-400 font-medium">Pro Plan</span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-dark-surface/30 backdrop-blur-sm border-r border-slate-700 min-h-[calc(100vh-80px)]">
          <nav className="p-4 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-blue-400 border border-blue-500/30'
                      : 'text-slate-300 hover:bg-slate-700/30 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}