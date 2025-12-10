import { useEffect, useState } from 'react';
import { X, Play, Star, Calendar, Clock, Bookmark } from 'lucide-react';
import { storageService } from '../utils/storage';
import { authService } from '../utils/auth';

export default function DetailPage({ content, type, onClose, onPlay, user }) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [episodes, setEpisodes] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState(1);

  useEffect(() => {
    if (type === 'series') {
      loadEpisodes();
    }
    if (user) {
      checkBookmarkStatus();
    }
  }, [type, selectedSeason, user]);

  const loadEpisodes = () => {
    if (type === 'series') {
      const allEpisodes = storageService.getEpisodes();
      const filteredEpisodes = allEpisodes
        .filter(ep => ep.series_id === content.id && ep.season_number === selectedSeason)
        .sort((a, b) => a.episode_number - b.episode_number);

      setEpisodes(filteredEpisodes);
    }
  };

  const checkBookmarkStatus = () => {
    if (user) {
      setIsBookmarked(authService.isBookmarked(user.id, content.id, type));
    }
  };

  const handleBookmarkToggle = () => {
    if (!user) return;

    if (isBookmarked) {
      authService.removeBookmark(user.id, content.id, type);
      setIsBookmarked(false);
    } else {
      authService.addBookmark(user.id, content.id, type);
      setIsBookmarked(true);
    }
  };

  const seasons = type === 'series' ? [1, 2, 3] : [];

  return (
    <div className="fixed inset-0 bg-black z-50 overflow-y-auto">
      <button
        onClick={onClose}
        className="fixed top-4 right-4 z-50 bg-gray-900 hover:bg-emerald-500 hover:text-black text-white p-3 rounded-full transition-all duration-300 border border-gray-800"
      >
        <X className="h-6 w-6" />
      </button>

      <div className="relative h-[500px] w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${content.thumbnail_url})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/30" />
        </div>

        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end pb-12">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-2xl">
              {content.title}
            </h1>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-emerald-500 px-4 py-2 rounded-md">
                <Star className="h-5 w-5 text-black fill-current" />
                <span className="text-black font-bold">{content.rating.toFixed(1)}</span>
              </div>

              <div className="flex items-center space-x-2 text-gray-300">
                <Calendar className="h-5 w-5" />
                <span className="font-medium">{content.release_year}</span>
              </div>

              {type === 'movie' && 'duration' in content && (
                <div className="flex items-center space-x-2 text-gray-300">
                  <Clock className="h-5 w-5" />
                  <span className="font-medium">{content.duration} min</span>
                </div>
              )}

              <span className="px-3 py-1 bg-gray-800 text-emerald-400 rounded-md font-medium border border-gray-700">
                {content.genre}
              </span>
            </div>

            <div className="flex space-x-4">
              {type === 'movie' && 'video_url' in content && (
                <button
                  onClick={() => onPlay(content.video_url)}
                  className="flex items-center space-x-2 bg-emerald-500 text-black px-8 py-3 rounded-md font-bold hover:bg-emerald-400 transition-all duration-300 shadow-xl shadow-emerald-500/50 hover:scale-105"
                >
                  <Play className="h-5 w-5 fill-current" />
                  <span>Play Movie</span>
                </button>
              )}

              {user && (
                <button
                  onClick={handleBookmarkToggle}
                  className={`flex items-center space-x-2 px-8 py-3 rounded-md font-bold transition-all duration-300 border-2 ${
                    isBookmarked
                      ? 'bg-emerald-500 text-black border-emerald-500 hover:bg-emerald-400'
                      : 'bg-transparent text-white border-white hover:bg-white hover:text-black'
                  }`}
                >
                  <Bookmark className={`h-5 w-5 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span>{isBookmarked ? 'Bookmarked' : 'Add to Bookmarks'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Synopsis</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              {content.description}
            </p>
          </div>

          {type === 'series' && (
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <h2 className="text-2xl font-bold text-white">Episodes</h2>
                <div className="flex space-x-2">
                  {seasons.map((season) => (
                    <button
                      key={season}
                      onClick={() => setSelectedSeason(season)}
                      className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                        selectedSeason === season
                          ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-emerald-400 border border-gray-700'
                      }`}
                    >
                      Season {season}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {episodes.map((episode) => (
                  <div
                    key={episode.id}
                    className="bg-gray-900 rounded-md p-4 hover:bg-gray-800 transition-all duration-300 cursor-pointer group border border-gray-800"
                    onClick={() => onPlay(episode.video_url)}
                  >
                    <div className="flex space-x-4">
                      <div className="relative flex-shrink-0 w-40 h-24 rounded overflow-hidden">
                        <img
                          src={episode.thumbnail_url}
                          alt={episode.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Play className="h-8 w-8 text-emerald-500 fill-current" />
                        </div>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-white font-bold">
                            {episode.episode_number}. {episode.title}
                          </h3>
                          <span className="text-gray-400 text-sm">{episode.duration} min</span>
                        </div>
                        <p className="text-gray-400 text-sm line-clamp-2">
                          {episode.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
