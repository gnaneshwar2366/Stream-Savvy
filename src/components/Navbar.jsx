import { Film, Tv, Search, Home, User, LogOut, Bookmark, Shield } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ currentPage, onNavigate, onSearch, user, onLogout }) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  return (
    <nav className="bg-black border-b border-gray-900 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center space-x-2 group"
            >
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-2 rounded-md shadow-lg group-hover:shadow-emerald-500/50 transition-all duration-300 group-hover:scale-105">
                <Film className="h-6 w-6 text-black" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent tracking-tight">
                StreamSavvy
              </span>
            </button>

            <div className="hidden md:flex space-x-1">
              <button
                onClick={() => onNavigate('home')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-300 font-medium ${
                  currentPage === 'home'
                    ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30'
                    : 'text-gray-300 hover:text-emerald-400 hover:bg-gray-900'
                }`}
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </button>

              <button
                onClick={() => onNavigate('movies')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-300 font-medium ${
                  currentPage === 'movies'
                    ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30'
                    : 'text-gray-300 hover:text-emerald-400 hover:bg-gray-900'
                }`}
              >
                <Film className="h-4 w-4" />
                <span>Movies</span>
              </button>

              <button
                onClick={() => onNavigate('series')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-300 font-medium ${
                  currentPage === 'series'
                    ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30'
                    : 'text-gray-300 hover:text-emerald-400 hover:bg-gray-900'
                }`}
              >
                <Tv className="h-4 w-4" />
                <span>Series</span>
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search movies, series..."
                onChange={(e) => onSearch(e.target.value)}
                className="w-64 bg-gray-900 text-white placeholder-gray-500 rounded-md pl-10 pr-4 py-2 border border-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
            </div>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 bg-gray-900 hover:bg-gray-800 px-4 py-2 rounded-md border border-gray-800 transition-all duration-300"
                >
                  <div className="bg-emerald-500 p-1.5 rounded-full">
                    <User className="h-4 w-4 text-black" />
                  </div>
                  <span className="text-white font-medium">{user.username}</span>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-md shadow-xl overflow-hidden">
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        onNavigate('bookmarks');
                      }}
                      className="flex items-center space-x-2 w-full px-4 py-3 text-white hover:bg-gray-800 transition-all duration-300"
                    >
                      <Bookmark className="h-4 w-4" />
                      <span>My Bookmarks</span>
                    </button>

                    {user.isAdmin && (
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          onNavigate('admin');
                        }}
                        className="flex items-center space-x-2 w-full px-4 py-3 text-emerald-400 hover:bg-gray-800 transition-all duration-300"
                      >
                        <Shield className="h-4 w-4" />
                        <span>Admin Panel</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        onLogout();
                      }}
                      className="flex items-center space-x-2 w-full px-4 py-3 text-red-400 hover:bg-gray-800 transition-all duration-300 border-t border-gray-800"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => onNavigate('login')}
                className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-2 rounded-md font-medium transition-all duration-300"
              >
                <User className="h-4 w-4" />
                <span>Login</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
