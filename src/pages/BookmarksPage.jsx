import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { authService } from '../utils/auth';
import { storageService } from '../utils/storage';
import ContentCard from '../components/ContentCard';

export default function BookmarksPage({ user, onContentSelect }) {
  const [bookmarkedContent, setBookmarkedContent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookmarks();
  }, [user]);

  const loadBookmarks = () => {
    if (!user) {
      setLoading(false);
      return;
    }

    const bookmarks = authService.getUserBookmarks(user.id);
    const movies = storageService.getMovies();
    const series = storageService.getSeries();

    const content = bookmarks.map(bookmark => {
      if (bookmark.contentType === 'movie') {
        return {
          ...movies.find(m => m.id === bookmark.contentId),
          type: 'movie'
        };
      } else {
        return {
          ...series.find(s => s.id === bookmark.contentId),
          type: 'series'
        };
      }
    }).filter(item => item.id);

    setBookmarkedContent(content);
    setLoading(false);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Bookmark className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Sign in to view bookmarks</h2>
          <p className="text-gray-400">Save your favorite content for later</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-8">
          <Bookmark className="h-8 w-8 text-emerald-500" />
          <h1 className="text-4xl font-bold text-white">My Bookmarks</h1>
        </div>

        {bookmarkedContent.length === 0 ? (
          <div className="text-center py-20">
            <Bookmark className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">No bookmarks yet</h2>
            <p className="text-gray-400">Start adding your favorite movies and series!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {bookmarkedContent.map((content) => (
              <ContentCard
                key={`${content.type}-${content.id}`}
                content={content}
                onClick={() => onContentSelect(content, content.type)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
