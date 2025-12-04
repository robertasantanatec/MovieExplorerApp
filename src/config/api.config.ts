// Configuração da API TMDB
// Para usar: Obtenha uma chave gratuita em https://www.themoviedb.org/settings/api

export const API_CONFIG = {
  BASE_URL: 'https://api.themoviedb.org/3',
  // IMPORTANTE: Substitua pela sua chave de API do TMDB
  API_KEY: 'SUA_CHAVE_API_AQUI', // Obtenha em: https://www.themoviedb.org/settings/api
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
  POSTER_SIZE: 'w500',
  BACKDROP_SIZE: 'w780',
  LANGUAGE: 'pt-BR',
};

export const API_ENDPOINTS = {
  POPULAR_MOVIES: '/movie/popular',
  TOP_RATED_MOVIES: '/movie/top_rated',
  NOW_PLAYING: '/movie/now_playing',
  UPCOMING: '/movie/upcoming',
  MOVIE_DETAILS: (movieId: number) => `/movie/${movieId}`,
  SEARCH_MOVIES: '/search/movie',
  GENRES: '/genre/movie/list',
};

export const getImageUrl = (path: string | null, size: 'poster' | 'backdrop' = 'poster'): string => {
  if (!path) {
    return 'https://via.placeholder.com/500x750/1a1a1a/ffffff?text=Sem+Imagem';
  }
  
  const imageSize = size === 'poster' ? API_CONFIG.POSTER_SIZE : API_CONFIG.BACKDROP_SIZE;
  return `${API_CONFIG.IMAGE_BASE_URL}/${imageSize}${path}`;
};
