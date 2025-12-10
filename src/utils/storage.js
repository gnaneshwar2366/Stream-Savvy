const MOVIES_KEY = 'streamsavvy_movies';
const SERIES_KEY = 'streamsavvy_series';
const EPISODES_KEY = 'streamsavvy_episodes';

import moviesData from '../data/movies.json';
import seriesData from '../data/series.json';
import episodesData from '../data/episodes.json';

const initialMovies = moviesData;
const initialSeries = seriesData;
const initialEpisodes = episodesData;

export const storageService = {
  initializeData() {
    if (!localStorage.getItem(MOVIES_KEY)) {
      localStorage.setItem(MOVIES_KEY, JSON.stringify(initialMovies));
    }
    if (!localStorage.getItem(SERIES_KEY)) {
      localStorage.setItem(SERIES_KEY, JSON.stringify(initialSeries));
    }
    if (!localStorage.getItem(EPISODES_KEY)) {
      localStorage.setItem(EPISODES_KEY, JSON.stringify(initialEpisodes));
    }
  },

  getMovies() {
    this.initializeData();
    const movies = localStorage.getItem(MOVIES_KEY);
    return movies ? JSON.parse(movies) : [];
  },

  getSeries() {
    this.initializeData();
    const series = localStorage.getItem(SERIES_KEY);
    return series ? JSON.parse(series) : [];
  },

  getEpisodes() {
    this.initializeData();
    const episodes = localStorage.getItem(EPISODES_KEY);
    return episodes ? JSON.parse(episodes) : [];
  },

  addMovie(movie) {
    const movies = this.getMovies();
    const newMovie = {
      ...movie,
      id: Date.now().toString()
    };
    movies.push(newMovie);
    localStorage.setItem(MOVIES_KEY, JSON.stringify(movies));
    return newMovie;
  },

  addSeries(series) {
    const allSeries = this.getSeries();
    const newSeries = {
      ...series,
      id: Date.now().toString()
    };
    allSeries.push(newSeries);
    localStorage.setItem(SERIES_KEY, JSON.stringify(allSeries));
    return newSeries;
  },

  addEpisode(episode) {
    const episodes = this.getEpisodes();
    const newEpisode = {
      ...episode,
      id: Date.now().toString()
    };
    episodes.push(newEpisode);
    localStorage.setItem(EPISODES_KEY, JSON.stringify(episodes));
    return newEpisode;
  },

  updateMovie(id, updates) {
    const movies = this.getMovies();
    const index = movies.findIndex(m => m.id === id);
    if (index !== -1) {
      movies[index] = { ...movies[index], ...updates };
      localStorage.setItem(MOVIES_KEY, JSON.stringify(movies));
      return movies[index];
    }
    return null;
  },

  updateSeries(id, updates) {
    const series = this.getSeries();
    const index = series.findIndex(s => s.id === id);
    if (index !== -1) {
      series[index] = { ...series[index], ...updates };
      localStorage.setItem(SERIES_KEY, JSON.stringify(series));
      return series[index];
    }
    return null;
  },

  deleteMovie(id) {
    const movies = this.getMovies();
    const filtered = movies.filter(m => m.id !== id);
    localStorage.setItem(MOVIES_KEY, JSON.stringify(filtered));
  },

  deleteSeries(id) {
    const series = this.getSeries();
    const filtered = series.filter(s => s.id !== id);
    localStorage.setItem(SERIES_KEY, JSON.stringify(filtered));
  },

  deleteEpisode(id) {
    const episodes = this.getEpisodes();
    const filtered = episodes.filter(e => e.id !== id);
    localStorage.setItem(EPISODES_KEY, JSON.stringify(filtered));
  },

  updateEpisode(id, updates) {
    const episodes = this.getEpisodes();
    const index = episodes.findIndex(e => e.id === id);
    if (index !== -1) {
      episodes[index] = { ...episodes[index], ...updates };
      localStorage.setItem(EPISODES_KEY, JSON.stringify(episodes));
      return episodes[index];
    }
    return null;
  },

  getEpisodesBySeriesId(seriesId) {
    const episodes = this.getEpisodes();
    return episodes.filter(e => e.series_id === seriesId);
  }
};
