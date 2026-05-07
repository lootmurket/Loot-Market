import React, { useState } from 'react';
import { Home, MessageCircle, ShoppingCart, User, Gamepad2, Users, Gift, Star, Key, Gamepad, Coins, Sword } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-black text-white overflow-hidden">
      {/* Animated background stars */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute w-1 h-1 bg-white rounded-full top-10 left-20 animate-pulse" style={{animationDelay: '0s'}}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full top-32 left-40 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full top-64 right-32 animate-pulse" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-32 right-20 animate-pulse" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute w-1 h-1 bg-white rounded-full bottom-48 left-32 animate-pulse" style={{animationDelay: '0.8s'}}></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col h-screen max-w-md mx-auto">
        {/* Header with logo */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 pt-12 pb-8">
          {/* Neon circle with icons */}
          <div className="relative w-64 h-64 mb-8 flex items-center justify-center">
            {/* Animated neon circle */}
            <div className="absolute inset-0 rounded-full border-2 border-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-spin" style={{animationDuration: '4s'}}></div>
            <div className="absolute inset-1 rounded-full bg-gradient-to-b from-gray-900 via-purple-900 to-black"></div>
            
            {/* Center title */}
            <div className="relative text-center z-10">
              <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 drop-shadow-lg" style={{textShadow: '0 0 20px rgba(253, 230, 138, 0.8)'}}>
                LOOT
              </h1>
              <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 drop-shadow-lg" style={{textShadow: '0 0 20px rgba(253, 230, 138, 0.8)'}}>
                MARKET
              </h1>
            </div>

            {/* Floating icons around circle */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-16">
              <div className="relative w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center" style={{boxShadow: '0 0 20px rgba(251, 146, 60, 0.6)'}}>
                <span className="text-2xl">📦</span>
              </div>
            </div>
            
            <div className="absolute top-1/4 right-0 translate-x-16">
              <div className="relative w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center" style={{boxShadow: '0 0 20px rgba(59, 130, 246, 0.6)'}}>
                <Gamepad2 size={24} />
              </div>
            </div>

            <div className="absolute bottom-1/4 right-0 translate-x-16">
              <div className="relative w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center" style={{boxShadow: '0 0 20px rgba(168, 85, 247, 0.6)'}}>
                <span className="text-2xl">🧪</span>
              </div>
            </div>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-16">
              <div className="relative w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center" style={{boxShadow: '0 0 20px rgba(34, 211, 238, 0.6)'}}>
                <span className="text-2xl">💎</span>
              </div>
            </div>

            <div className="absolute top-1/4 left-0 -translate-x-16">
              <div className="relative w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-400 rounded-lg flex items-center justify-center" style={{boxShadow: '0 0 20px rgba(236, 72, 153, 0.6)'}}>
                <span className="text-2xl">✨</span>
              </div>
            </div>
          </div>

          {/* Search bar */}
          <div className="w-full px-4 mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg blur opacity-75"></div>
              <input
                type="text"
                placeholder="Search gaming loot..."
                className="relative w-full px-4 py-3 bg-gray-900 text-white placeholder-gray-400 rounded-lg border border-purple-500 focus:outline-none focus:border-blue-400 transition"
              />
            </div>
          </div>

          {/* Category Grid */}
          <div className="w-full px-4 grid grid-cols-2 gap-4 mb-8">
            <CategoryCard icon={<Gamepad2 size={28} />} label="Game Skins" />
            <CategoryCard icon={<Users size={28} />} label="Gaming Accounts" />
            <CategoryCard icon={<Gift size={28} />} label="Gift Cards" />
            <CategoryCard icon={<Star size={28} />} label="In-Game Items" />
            <CategoryCard icon={<Key size={28} />} label="Game Keys" />
            <CategoryCard icon={<Gamepad size={28} />} label="Gaming Gear" />
            <CategoryCard icon={<Coins size={28} />} label="Gold & Currencies" />
            <CategoryCard icon={<Sword size={28} />} label="Collector Items" />
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="border-t border-purple-500/30 bg-black/50 backdrop-blur-md px-4 py-4">
          <div className="flex justify-around items-center">
            <NavItem icon={<Home size={24} />} label="Home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
            <NavItem icon={<MessageCircle size={24} />} label="Messages" active={activeTab === 'messages'} onClick={() => setActiveTab('messages')} />
            <NavItem icon={<ShoppingCart size={24} />} label="Cart" active={activeTab === 'cart'} onClick={() => setActiveTab('cart')} />
            <NavItem icon={<User size={24} />} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryCard({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="group relative overflow-hidden rounded-lg p-4 bg-gray-900/50 border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300 flex flex-col items-center gap-2">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-300"></div>
      <div className="relative z-10 text-purple-400 group-hover:text-blue-300 transition-colors">
        {icon}
      </div>
      <span className="relative z-10 text-xs font-semibold text-gray-300 group-hover:text-white transition-colors text-center">
        {label}
      </span>
    </button>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 relative group"
    >
      <div className={`p-2 rounded-lg transition-all ${
        active
          ? 'text-purple-400'
          : 'text-gray-400 group-hover:text-purple-300'
      }`}>
        {icon}
      </div>
      <span className={`text-xs font-semibold ${
        active
          ? 'text-purple-400'
          : 'text-gray-400 group-hover:text-purple-300'
      }`}>
        {label}
      </span>
      {active && (
        <div className="absolute bottom-0 w-6 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
      )}
    </button>
  );
}

export default App;