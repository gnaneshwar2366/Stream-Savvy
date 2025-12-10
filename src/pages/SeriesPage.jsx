import { useEffect, useState } from 'react';
import { storageService } from '../utils/storage';
import ContentCard from '../components/ContentCard';

export default function SeriesPage({ onSeriesSelect, searchQuery }) {
  const [series, setSeries] = useState([]);
  const [filteredSeries, setFilteredSeries] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [loading, setLoading] = useState(true);

  const genres = ['All', 'Action', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Sci-Fi', 'Romance'];

  useEffect(() => {
    loadSeries();
  }, []);

  useEffect(() => {
    filterSeries();
  }, [series, selectedGenre, searchQuery]);

  const loadSeries = () => {
    const allSeries = storageService.getSeries();
    const sortedSeries = [...allSeries].sort((a, b) => b.rating - a.rating);
    setSeries(sortedSeries);
    setLoading(false);
  };

  const filterSeries = () => {
    let filtered = series;

    if (selectedGenre !== 'All') {
      filtered = filtered.filter(s => s.genre === selectedGenre);
    }

    if (searchQuery) {
      filtered = filtered.filter(s =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredSeries(filtered);
  };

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
        <h1 className="text-4xl font-bold text-white mb-8">Series</h1>

        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-6 py-2 rounded-md font-medium transition-all duration-300 whitespace-nowrap ${
                selectedGenre === genre
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/30'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-emerald-400 border border-gray-700'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredSeries.map((s) => (
            <ContentCard
              key={s.id}
              content={s}
              onClick={() => onSeriesSelect(s)}
            />
          ))}
        </div>

        {filteredSeries.length === 0 && (
          <div className="text-center text-gray-400 mt-12">
            <p className="text-xl">No series found</p>
          </div>
        )}
      </div>
    </div>
  );
}
