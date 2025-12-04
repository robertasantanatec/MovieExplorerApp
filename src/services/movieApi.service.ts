import axios, { AxiosInstance, AxiosError } from 'axios';
import { API_CONFIG, API_ENDPOINTS } from '../config/api.config';
import { Movie, MovieDetails, ApiResponse, SearchParams } from '../types/movie.types';

class MovieApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: 10000,
      params: {
        api_key: API_CONFIG.API_KEY,
        language: API_CONFIG.LANGUAGE,
      },
    });

    // Interceptor para tratamento de erros
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        console.error('API Error:', error.message);
        if (error.response) {
          console.error('Response data:', error.response.data);
          console.error('Response status:', error.response.status);
        }
        return Promise.reject(error);
      }
    );
  }

  // Buscar filmes populares
  async getPopularMovies(page: number = 1): Promise<ApiResponse<Movie>> {
    try {
      const response = await this.api.get<ApiResponse<Movie>>(
        API_ENDPOINTS.POPULAR_MOVIES,
        { params: { page } }
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Buscar filmes mais bem avaliados
  async getTopRatedMovies(page: number = 1): Promise<ApiResponse<Movie>> {
    try {
      const response = await this.api.get<ApiResponse<Movie>>(
        API_ENDPOINTS.TOP_RATED_MOVIES,
        { params: { page } }
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Buscar filmes em cartaz
  async getNowPlayingMovies(page: number = 1): Promise<ApiResponse<Movie>> {
    try {
      const response = await this.api.get<ApiResponse<Movie>>(
        API_ENDPOINTS.NOW_PLAYING,
        { params: { page } }
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Buscar filmes em breve
  async getUpcomingMovies(page: number = 1): Promise<ApiResponse<Movie>> {
    try {
      const response = await this.api.get<ApiResponse<Movie>>(
        API_ENDPOINTS.UPCOMING,
        { params: { page } }
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Buscar detalhes de um filme específico
  async getMovieDetails(movieId: number): Promise<MovieDetails> {
    try {
      const response = await this.api.get<MovieDetails>(
        API_ENDPOINTS.MOVIE_DETAILS(movieId)
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Pesquisar filmes por termo
  async searchMovies(searchParams: SearchParams): Promise<ApiResponse<Movie>> {
    try {
      const response = await this.api.get<ApiResponse<Movie>>(
        API_ENDPOINTS.SEARCH_MOVIES,
        { params: searchParams }
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  // Tratamento de erros centralizado
  private handleError(error: unknown): Error {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        return new Error(
          `Erro na API: ${error.response.status} - ${
            error.response.data.status_message || error.message
          }`
        );
      } else if (error.request) {
        return new Error('Sem resposta do servidor. Verifique sua conexão.');
      }
    }
    return new Error('Erro desconhecido ao buscar dados.');
  }
}

// Exportar instância única (Singleton)
export const movieApiService = new MovieApiService();
