import { useEffect, useState } from 'react';
import { storageService } from '../utils/storage';
import Hero from '../components/Hero';
import ContentRow from '../components/ContentRow';

export default function HomePage({ onContentSelect, searchQuery }) {
  const [featuredContent, setFeaturedContent] = useState(null);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [trendingSeries, setTrendingSeries] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [dramaMovies, setDramaMovies] = useState([]);
  const [filteredTrendingMovies, setFilteredTrendingMovies] = useState([]);
  const [filteredTrendingSeries, setFilteredTrendingSeries] = useState([]);
  const [filteredActionMovies, setFilteredActionMovies] = useState([]);
  const [filteredDramaMovies, setFilteredDramaMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, []);

  useEffect(() => {
    filterContent();
  }, [trendingMovies, trendingSeries, actionMovies, dramaMovies, searchQuery]);

  const loadContent = () => {
    const movies = storageService.getMovies();
    const series = storageService.getSeries();

    const sortedMovies = [...movies].sort((a, b) => b.rating - a.rating);
    const sortedSeries = [...series].sort((a, b) => b.rating - a.rating);

    setFeaturedContent(sortedMovies[0]);
    setTrendingMovies(sortedMovies.slice(0, 10));
    setActionMovies(sortedMovies.filter(m => m.genre === 'Action').slice(0, 10));
    setDramaMovies(sortedMovies.filter(m => m.genre === 'Drama').slice(0, 10));
    setTrendingSeries(sortedSeries.slice(0, 10));
    setLoading(false);
  };

  const filterContent = () => {
    const applyFilter = (items) => {
      if (!searchQuery) return items;
      return items.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    };

    setFilteredTrendingMovies(applyFilter(trendingMovies));
    setFilteredTrendingSeries(applyFilter(trendingSeries));
    setFilteredActionMovies(applyFilter(actionMovies));
    setFilteredDramaMovies(applyFilter(dramaMovies));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const hasResults = filteredTrendingMovies.length > 0 ||
                     filteredTrendingSeries.length > 0 ||
                     filteredActionMovies.length > 0 ||
                     filteredDramaMovies.length > 0;

  return (
    <div className="min-h-screen bg-black">
      {!searchQuery && (
        <Hero
          content={featuredContent}
          onPlay={() => featuredContent && onContentSelect(featuredContent, 'movie')}
          onInfo={() => featuredContent && onContentSelect(featuredContent, 'movie')}
        />
      )}

      <div className="space-y-12 py-12">
        {searchQuery && !hasResults && (
          <div className="text-center text-gray-400 py-20">
            <p className="text-2xl">No results found for "{searchQuery}"</p>
            <p className="text-sm mt-2">Try searching for something else</p>
          </div>
        )}

        {filteredTrendingMovies.length > 0 && (
          <ContentRow
            title={searchQuery ? "Movies" : "Trending Movies"}
            items={filteredTrendingMovies}
            onItemClick={(item) => onContentSelect(item, 'movie')}
          />
        )}

        {filteredTrendingSeries.length > 0 && (
          <ContentRow
            title={searchQuery ? "Series" : "Popular Series"}
            items={filteredTrendingSeries}
            onItemClick={(item) => onContentSelect(item, 'series')}
          />
        )}

        {filteredActionMovies.length > 0 && (
          <ContentRow
            title="Action Movies"
            items={filteredActionMovies}
            onItemClick={(item) => onContentSelect(item, 'movie')}
          />
        )}

        {filteredDramaMovies.length > 0 && (
          <ContentRow
            title="Drama Movies"
            items={filteredDramaMovies}
            onItemClick={(item) => onContentSelect(item, 'movie')}
          />
        )}
      </div>
    </div>
  );
}
