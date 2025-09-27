import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Download,
  Mail,
  Key,
  Globe,
  Smartphone,
  Save
} from 'lucide-react';

export function Settings({ user, setUser }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [notifications, setNotifications] = useState({
    email: true,
    browser: true,
    ipProtection: true,
    payments: true,
    marketing: false,
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'data', label: 'Data & Privacy', icon: Download },
  ];

  const subscriptionPlans = [
    {
      name: 'Creator',
      price: '$29',
      period: 'month',
      features: [
        '10 AI video generations/month',
        'Basic templates',
        'Standard support',
        'IP protection (5 videos)',
      ],
      current: false,
    },
    {
      name: 'Pro',
      price: '$79',
      period: 'month',
      features: [
        'Unlimited AI generations',
        'Premium templates',
        'Priority support',
        'Advanced IP protection',
        'Analytics dashboard',
        'Custom branding',
      ],
      current: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      features: [
        'Everything in Pro',
        'White-label solution',
        'Dedicated support',
        'Custom integrations',
        'Team management',
        'SLA guarantee',
      ],
      current: false,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 mt-2">
          Manage your account preferences and configuration.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-64">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'text-slate-300 hover:bg-slate-700/30 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="card space-y-6">
              <h2 className="text-xl font-semibold text-white">Profile Settings</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    defaultValue="Alex Creator"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue={user.email}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Company</label>
                  <input
                    type="text"
                    placeholder="Your company name"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Time Zone</label>
                  <select className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                    <option>UTC-8 (Pacific Time)</option>
                    <option>UTC-5 (Eastern Time)</option>
                    <option>UTC+0 (GMT)</option>
                    <option>UTC+1 (Central European Time)</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Bio</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about yourself and your work..."
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>
              
              <button className="btn-primary flex items-center space-x-2">
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card space-y-6">
              <h2 className="text-xl font-semibold text-white">Notification Preferences</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-slate-700">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="font-medium text-white">Email Notifications</p>
                      <p className="text-sm text-slate-400">Receive updates via email</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.email}
                      onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between py-3 border-b border-slate-700">
                  <div className="flex items-center space-x-3">
                    <Globe className="w-5 h-5 text-green-400" />
                    <div>
                      <p className="font-medium text-white">Browser Notifications</p>
                      <p className="text-sm text-slate-400">Get notified in your browser</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.browser}
                      onChange={(e) => setNotifications({...notifications, browser: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between py-3 border-b border-slate-700">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-purple-400" />
                    <div>
                      <p className="font-medium text-white">IP Protection Updates</p>
                      <p className="text-sm text-slate-400">Blockchain transaction confirmations</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.ipProtection}
                      onChange={(e) => setNotifications({...notifications, ipProtection: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between py-3 border-b border-slate-700">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-yellow-400" />
                    <div>
                      <p className="font-medium text-white">Payment Notifications</p>
                      <p className="text-sm text-slate-400">Sales and subscription updates</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.payments}
                      onChange={(e) => setNotifications({...notifications, payments: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="font-medium text-white">Marketing Communications</p>
                      <p className="text-sm text-slate-400">Product updates and tips</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.marketing}
                      onChange={(e) => setNotifications({...notifications, marketing: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>
              </div>
              
              <button className="btn-primary flex items-center space-x-2">
                <Save className="w-4 h-4" />
                <span>Save Preferences</span>
              </button>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-xl font-semibold text-white mb-6">Wallet Connection</h2>
                <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                  <div>
                    <p className="font-medium text-white">Web3 Wallet</p>
                    <p className="text-sm text-slate-400">Connect your wallet for blockchain features</p>
                  </div>
                  <ConnectButton />
                </div>
              </div>
              
              <div className="card">
                <h2 className="text-xl font-semibold text-white mb-6">Password & Authentication</h2>
                <div className="space-y-4">
                  <button className="w-full flex items-center justify-between p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                    <div className="flex items-center space-x-3">
                      <Key className="w-5 h-5 text-blue-400" />
                      <div className="text-left">
                        <p className="font-medium text-white">Change Password</p>
                        <p className="text-sm text-slate-400">Update your account password</p>
                      </div>
                    </div>
                    <span className="text-slate-400">→</span>
                  </button>
                  
                  <button className="w-full flex items-center justify-between p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-green-400" />
                      <div className="text-left">
                        <p className="font-medium text-white">Two-Factor Authentication</p>
                        <p className="text-sm text-slate-400">Add an extra layer of security</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">Enabled</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-xl font-semibold text-white mb-6">Current Plan</h2>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {subscriptionPlans.map((plan) => (
                    <div key={plan.name} className={`border rounded-xl p-6 ${
                      plan.current 
                        ? 'border-blue-500 bg-blue-500/5' 
                        : 'border-slate-600'
                    }`}>
                      <div className="text-center mb-6">
                        {plan.current && (
                          <span className="inline-block px-3 py-1 bg-blue-500 text-white text-xs font-medium rounded-full mb-3">
                            Current Plan
                          </span>
                        )}
                        <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                        <div className="mt-2">
                          <span className="text-3xl font-bold text-white">{plan.price}</span>
                          {plan.period && <span className="text-slate-400">/{plan.period}</span>}
                        </div>
                      </div>
                      
                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-2 text-sm">
                            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                            <span className="text-slate-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <button className={`w-full py-3 rounded-lg font-medium transition-colors ${
                        plan.current
                          ? 'bg-slate-600 text-slate-300 cursor-not-allowed'
                          : 'bg-blue-500 hover:bg-blue-600 text-white'
                      }`}>
                        {plan.current ? 'Current Plan' : 
                         plan.name === 'Enterprise' ? 'Contact Sales' : 'Upgrade'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="card">
                <h2 className="text-xl font-semibold text-white mb-6">Billing History</h2>
                <div className="space-y-3">
                  {[
                    { date: '2024-01-01', amount: '$79.00', status: 'Paid', plan: 'Pro Monthly' },
                    { date: '2023-12-01', amount: '$79.00', status: 'Paid', plan: 'Pro Monthly' },
                    { date: '2023-11-01', amount: '$79.00', status: 'Paid', plan: 'Pro Monthly' },
                  ].map((invoice, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg">
                      <div>
                        <p className="font-medium text-white">{invoice.plan}</p>
                        <p className="text-sm text-slate-400">{invoice.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-white">{invoice.amount}</p>
                        <span className="text-xs text-green-400">{invoice.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'data' && (
            <div className="card space-y-6">
              <h2 className="text-xl font-semibold text-white">Data & Privacy</h2>
              
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                  <div className="flex items-center space-x-3">
                    <Download className="w-5 h-5 text-blue-400" />
                    <div className="text-left">
                      <p className="font-medium text-white">Export Data</p>
                      <p className="text-sm text-slate-400">Download all your account data</p>
                    </div>
                  </div>
                  <span className="text-slate-400">→</span>
                </button>
                
                <button className="w-full flex items-center justify-between p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-purple-400" />
                    <div className="text-left">
                      <p className="font-medium text-white">Privacy Settings</p>
                      <p className="text-sm text-slate-400">Manage data collection preferences</p>
                    </div>
                  </div>
                  <span className="text-slate-400">→</span>
                </button>
                
                <button className="w-full flex items-center justify-between p-4 bg-red-500/10 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition-colors">
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-red-400" />
                    <div className="text-left">
                      <p className="font-medium text-red-400">Delete Account</p>
                      <p className="text-sm text-red-300">Permanently delete your account and data</p>
                    </div>
                  </div>
                  <span className="text-red-400">→</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}