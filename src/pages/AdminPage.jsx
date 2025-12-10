import { useState, useEffect } from 'react';
import { Plus, Film, Tv, Trash2, Edit, Play } from 'lucide-react';
import { storageService } from '../utils/storage';

export default function AdminPage({ user, onNavigate }) {
  const [activeTab, setActiveTab] = useState('movies');
  const [movies, setMovies] = useState([]);
  const [series, setSeries] = useState([]);
  const [episodes, setEpisodes] = useState([]);
  const [selectedSeries, setSelectedSeries] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    thumbnail_url: '',
    video_url: '',
    duration: '',
    release_year: '',
    genre: '',
    rating: '',
    season_number: '',
    episode_number: ''
  });

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = () => {
    setMovies(storageService.getMovies());
    setSeries(storageService.getSeries());
    setEpisodes(storageService.getEpisodes());
  };

  if (!user || !user.isAdmin) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Access Denied</h2>
          <p className="text-gray-400 mb-4">You need admin privileges to access this page</p>
          <button
            onClick={() => onNavigate('home')}
            className="bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-2 rounded-md font-medium"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (activeTab === 'episodes') {
      const episodeData = {
        series_id: selectedSeries.id,
        title: formData.title,
        description: formData.description,
        thumbnail_url: formData.thumbnail_url,
        video_url: formData.video_url,
        duration: parseInt(formData.duration),
        season_number: parseInt(formData.season_number),
        episode_number: parseInt(formData.episode_number)
      };

      if (editingItem) {
        storageService.updateEpisode(editingItem.id, episodeData);
      } else {
        storageService.addEpisode(episodeData);
      }
    } else {
      const contentData = {
        ...formData,
        duration: formData.duration ? parseInt(formData.duration) : undefined,
        release_year: parseInt(formData.release_year),
        rating: parseFloat(formData.rating)
      };

      if (activeTab === 'movies') {
        if (editingItem) {
          storageService.updateMovie(editingItem.id, contentData);
        } else {
          storageService.addMovie(contentData);
        }
      } else {
        const { duration, video_url, season_number, episode_number, ...seriesData } = contentData;
        if (editingItem) {
          storageService.updateSeries(editingItem.id, seriesData);
        } else {
          storageService.addSeries(seriesData);
        }
      }
    }

    loadContent();
    setShowAddForm(false);
    setEditingItem(null);
    resetFormData();
  };

  const resetFormData = () => {
    setFormData({
      title: '',
      description: '',
      thumbnail_url: '',
      video_url: '',
      duration: '',
      release_year: '',
      genre: '',
      rating: '',
      season_number: '',
      episode_number: ''
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      if (activeTab === 'movies') {
        storageService.deleteMovie(id);
      } else if (activeTab === 'series') {
        storageService.deleteSeries(id);
      } else if (activeTab === 'episodes') {
        storageService.deleteEpisode(id);
      }
      loadContent();
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title || '',
      description: item.description || '',
      thumbnail_url: item.thumbnail_url || '',
      video_url: item.video_url || '',
      duration: item.duration || '',
      release_year: item.release_year || '',
      genre: item.genre || '',
      rating: item.rating || '',
      season_number: item.season_number || '',
      episode_number: item.episode_number || ''
    });
    setShowAddForm(true);
  };

  const handleManageEpisodes = (seriesItem) => {
    setSelectedSeries(seriesItem);
    setActiveTab('episodes');
  };

  const currentContent = activeTab === 'movies' ? movies : activeTab === 'series' ? series : episodes.filter(e => e.series_id === selectedSeries?.id);

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white">Admin Panel</h1>
            {activeTab === 'episodes' && selectedSeries && (
              <p className="text-gray-400 mt-2">Managing episodes for: {selectedSeries.title}</p>
            )}
          </div>
          <div className="flex space-x-4">
            {activeTab === 'episodes' && (
              <button
                onClick={() => {
                  setActiveTab('series');
                  setSelectedSeries(null);
                  setShowAddForm(false);
                  setEditingItem(null);
                  resetFormData();
                }}
                className="flex items-center space-x-2 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-md font-medium transition-all duration-300"
              >
                <span>← Back to Series</span>
              </button>
            )}
            <button
              onClick={() => {
                setShowAddForm(!showAddForm);
                if (showAddForm) {
                  setEditingItem(null);
                  resetFormData();
                }
              }}
              className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-3 rounded-md font-medium transition-all duration-300"
            >
              <Plus className="h-5 w-5" />
              <span>{editingItem ? 'Cancel Edit' : `Add ${activeTab === 'movies' ? 'Movie' : activeTab === 'series' ? 'Series' : 'Episode'}`}</span>
            </button>
          </div>
        </div>

        {activeTab !== 'episodes' && (
          <div className="flex space-x-2 mb-8">
            <button
              onClick={() => {
                setActiveTab('movies');
                setShowAddForm(false);
                setEditingItem(null);
                resetFormData();
              }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === 'movies'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Film className="h-5 w-5" />
              <span>Movies ({movies.length})</span>
            </button>
            <button
              onClick={() => {
                setActiveTab('series');
                setShowAddForm(false);
                setEditingItem(null);
                resetFormData();
              }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                activeTab === 'series'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Tv className="h-5 w-5" />
              <span>Series ({series.length})</span>
            </button>
          </div>
        )}

        {showAddForm && (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">
              {editingItem ? 'Edit' : 'Add New'} {activeTab === 'movies' ? 'Movie' : activeTab === 'series' ? 'Series' : 'Episode'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-medium mb-2">Title</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {activeTab !== 'episodes' && (
                  <div>
                    <label className="block text-white font-medium mb-2">Release Year</label>
                    <input
                      type="number"
                      required
                      value={formData.release_year}
                      onChange={(e) => setFormData({ ...formData, release_year: e.target.value })}
                      className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                )}

                {activeTab !== 'episodes' && (
                  <div>
                    <label className="block text-white font-medium mb-2">Genre</label>
                    <select
                      required
                      value={formData.genre}
                      onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                      className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="">Select Genre</option>
                      <option value="Action">Action</option>
                      <option value="Comedy">Comedy</option>
                      <option value="Drama">Drama</option>
                      <option value="Thriller">Thriller</option>
                      <option value="Horror">Horror</option>
                      <option value="Sci-Fi">Sci-Fi</option>
                      <option value="Romance">Romance</option>
                    </select>
                  </div>
                )}

                {activeTab !== 'episodes' && (
                  <div>
                    <label className="block text-white font-medium mb-2">Rating (0-10)</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      required
                      value={formData.rating}
                      onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                      className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                )}

                {(activeTab === 'movies' || activeTab === 'episodes') && (
                  <>
                    <div>
                      <label className="block text-white font-medium mb-2">Duration (minutes)</label>
                      <input
                        type="number"
                        required
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-2">Video URL</label>
                      <input
                        type="url"
                        required
                        value={formData.video_url}
                        onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
                        className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </>
                )}

                {activeTab === 'episodes' && (
                  <>
                    <div>
                      <label className="block text-white font-medium mb-2">Season Number</label>
                      <input
                        type="number"
                        required
                        value={formData.season_number}
                        onChange={(e) => setFormData({ ...formData, season_number: e.target.value })}
                        className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-2">Episode Number</label>
                      <input
                        type="number"
                        required
                        value={formData.episode_number}
                        onChange={(e) => setFormData({ ...formData, episode_number: e.target.value })}
                        className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </>
                )}
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Description</label>
                <textarea
                  required
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Thumbnail URL</label>
                <input
                  type="url"
                  required
                  value={formData.thumbnail_url}
                  onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
                  className="w-full bg-black text-white border border-gray-800 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-2 rounded-md font-medium transition-all duration-300"
                >
                  {editingItem ? 'Update' : 'Add'} {activeTab === 'movies' ? 'Movie' : activeTab === 'series' ? 'Series' : 'Episode'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingItem(null);
                    resetFormData();
                  }}
                  className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-md font-medium transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-800">
              <tr>
                <th className="text-left text-white font-medium px-6 py-4">Title</th>
                {activeTab === 'episodes' ? (
                  <>
                    <th className="text-left text-white font-medium px-6 py-4">Season</th>
                    <th className="text-left text-white font-medium px-6 py-4">Episode</th>
                    <th className="text-left text-white font-medium px-6 py-4">Duration</th>
                  </>
                ) : (
                  <>
                    <th className="text-left text-white font-medium px-6 py-4">Year</th>
                    <th className="text-left text-white font-medium px-6 py-4">Genre</th>
                    <th className="text-left text-white font-medium px-6 py-4">Rating</th>
                  </>
                )}
                <th className="text-left text-white font-medium px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentContent.map((item, index) => (
                <tr key={item.id} className={index % 2 === 0 ? 'bg-gray-900' : 'bg-black'}>
                  <td className="text-white px-6 py-4">{item.title}</td>
                  {activeTab === 'episodes' ? (
                    <>
                      <td className="text-gray-400 px-6 py-4">{item.season_number}</td>
                      <td className="text-gray-400 px-6 py-4">{item.episode_number}</td>
                      <td className="text-gray-400 px-6 py-4">{item.duration} min</td>
                    </>
                  ) : (
                    <>
                      <td className="text-gray-400 px-6 py-4">{item.release_year}</td>
                      <td className="text-gray-400 px-6 py-4">{item.genre}</td>
                      <td className="text-emerald-400 px-6 py-4">{item.rating.toFixed(1)}</td>
                    </>
                  )}
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                        title="Edit"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      {activeTab === 'series' && (
                        <button
                          onClick={() => handleManageEpisodes(item)}
                          className="text-emerald-400 hover:text-emerald-300 transition-colors"
                          title="Manage Episodes"
                        >
                          <Play className="h-5 w-5" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {currentContent.length === 0 && (
            <div className="text-center text-gray-400 py-12">
              <p className="text-xl">No {activeTab === 'episodes' ? 'episodes' : activeTab} found</p>
              {activeTab === 'episodes' && (
                <p className="text-sm mt-2">Add episodes to this series using the button above</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
