import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import SeriesPage from './pages/SeriesPage';
import DetailPage from './pages/DetailPage';
import PlayerPage from './pages/PlayerPage';
import LoginPage from './pages/LoginPage';
import BookmarksPage from './pages/BookmarksPage';
import AdminPage from './pages/AdminPage';
import { authService } from './utils/auth';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContent, setSelectedContent] = useState(null);
  const [selectedContentType, setSelectedContentType] = useState('movie');
  const [videoUrl, setVideoUrl] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
  }, []);

  const handleContentSelect = (content, type) => {
    setSelectedContent(content);
    setSelectedContentType(type);
    setCurrentPage('detail');
  };

  const handlePlay = (url) => {
    setVideoUrl(url);
    setCurrentPage('player');
  };

  const handleCloseDetail = () => {
    setCurrentPage('home');
    setSelectedContent(null);
  };

  const handleClosePlayer = () => {
    setCurrentPage('detail');
    setVideoUrl('');
  };

  const handleLogin = async (formData, isSignup) => {
    try {
      const loggedInUser = isSignup
        ? authService.register(formData.username, formData.email, formData.password)
        : authService.login(formData.email, formData.password);

      setUser(loggedInUser);
      setCurrentPage('home');
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-black">
      {currentPage !== 'detail' && currentPage !== 'player' && currentPage !== 'login' && (
        <Navbar
          currentPage={currentPage}
          onNavigate={(page) => setCurrentPage(page)}
          onSearch={setSearchQuery}
          user={user}
          onLogout={handleLogout}
        />
      )}

      {currentPage === 'login' && (
        <LoginPage onLogin={handleLogin} onNavigate={setCurrentPage} />
      )}

      {currentPage === 'home' && (
        <HomePage onContentSelect={handleContentSelect} searchQuery={searchQuery} />
      )}

      {currentPage === 'movies' && (
        <MoviesPage
          onMovieSelect={(movie) => handleContentSelect(movie, 'movie')}
          searchQuery={searchQuery}
        />
      )}

      {currentPage === 'series' && (
        <SeriesPage
          onSeriesSelect={(series) => handleContentSelect(series, 'series')}
          searchQuery={searchQuery}
        />
      )}

      {currentPage === 'bookmarks' && (
        <BookmarksPage user={user} onContentSelect={handleContentSelect} />
      )}

      {currentPage === 'admin' && (
        <AdminPage user={user} onNavigate={setCurrentPage} />
      )}

      {currentPage === 'detail' && selectedContent && (
        <DetailPage
          content={selectedContent}
          type={selectedContentType}
          onClose={handleCloseDetail}
          onPlay={handlePlay}
          user={user}
        />
      )}

      {currentPage === 'player' && videoUrl && (
        <PlayerPage videoUrl={videoUrl} onClose={handleClosePlayer} />
      )}
    </div>
  );
}

export default App;
