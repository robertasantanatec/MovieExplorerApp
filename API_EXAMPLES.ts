// EXEMPLOS DE USO DA API - Para referência e testes

import { movieApiService } from './src/services/movieApi.service';

/**
 * EXEMPLO 1: Buscar filmes populares
 */
async function exemploFilmesPopulares() {
  try {
    const response = await movieApiService.getPopularMovies(1);
    console.log('Total de filmes:', response.total_results);
    console.log('Primeiro filme:', response.results[0].title);
  } catch (error) {
    console.error('Erro:', error);
  }
}

/**
 * EXEMPLO 2: Buscar detalhes de um filme específico
 */
async function exemploDetalhesFilme() {
  try {
    // ID 550 = Fight Club
    const movie = await movieApiService.getMovieDetails(550);
    console.log('Título:', movie.title);
    console.log('Orçamento:', movie.budget);
    console.log('Nota:', movie.vote_average);
    console.log('Gêneros:', movie.genres.map(g => g.name).join(', '));
  } catch (error) {
    console.error('Erro:', error);
  }
}

/**
 * EXEMPLO 3: Pesquisar filmes por termo
 */
async function exemploPesquisaFilmes() {
  try {
    const response = await movieApiService.searchMovies({
      query: 'Matrix',
      page: 1,
    });
    
    console.log('Resultados encontrados:', response.total_results);
    response.results.forEach((movie, index) => {
      console.log(`${index + 1}. ${movie.title} (${movie.release_date})`);
    });
  } catch (error) {
    console.error('Erro:', error);
  }
}

/**
 * EXEMPLO 4: Buscar filmes mais bem avaliados
 */
async function exemploFilmesMelhores() {
  try {
    const response = await movieApiService.getTopRatedMovies(1);
    const top5 = response.results.slice(0, 5);
    
    console.log('Top 5 filmes mais bem avaliados:');
    top5.forEach((movie, index) => {
      console.log(
        `${index + 1}. ${movie.title} - Nota: ${movie.vote_average}`
      );
    });
  } catch (error) {
    console.error('Erro:', error);
  }
}

/**
 * EXEMPLO 5: Buscar filmes em cartaz
 */
async function exemploFilmesEmCartaz() {
  try {
    const response = await movieApiService.getNowPlayingMovies(1);
    console.log('Filmes em cartaz:', response.results.length);
    console.log('Primeiro filme em cartaz:', response.results[0].title);
  } catch (error) {
    console.error('Erro:', error);
  }
}

/**
 * EXEMPLO 6: Buscar próximos lançamentos
 */
async function exemploProximosLancamentos() {
  try {
    const response = await movieApiService.getUpcomingMovies(1);
    console.log('Próximos lançamentos:');
    response.results.slice(0, 3).forEach((movie) => {
      console.log(`- ${movie.title} (${movie.release_date})`);
    });
  } catch (error) {
    console.error('Erro:', error);
  }
}

/**
 * EXEMPLO 7: Paginação
 */
async function exemploPaginacao() {
  try {
    // Buscar página 1
    const page1 = await movieApiService.getPopularMovies(1);
    console.log('Página 1 - Primeiro filme:', page1.results[0].title);
    
    // Buscar página 2
    const page2 = await movieApiService.getPopularMovies(2);
    console.log('Página 2 - Primeiro filme:', page2.results[0].title);
    
    console.log('Total de páginas disponíveis:', page1.total_pages);
  } catch (error) {
    console.error('Erro:', error);
  }
}

/**
 * EXEMPLO 8: Tratamento de erros
 */
async function exemploTratamentoErros() {
  try {
    // Tentar buscar filme com ID inválido
    const movie = await movieApiService.getMovieDetails(999999999);
    console.log(movie);
  } catch (error) {
    console.error('Erro capturado:', error.message);
    // Exibe: "Erro na API: 404 - The resource you requested could not be found."
  }
}

/**
 * EXEMPLO 9: Busca avançada com múltiplas páginas
 */
async function exemploBuscaAvancada() {
  try {
    const allResults = [];
    
    // Buscar primeiras 3 páginas
    for (let page = 1; page <= 3; page++) {
      const response = await movieApiService.searchMovies({
        query: 'Avengers',
        page,
      });
      allResults.push(...response.results);
    }
    
    console.log('Total de filmes coletados:', allResults.length);
  } catch (error) {
    console.error('Erro:', error);
  }
}

/**
 * EXEMPLO 10: Filtrar filmes por nota
 */
async function exemploFiltrarPorNota() {
  try {
    const response = await movieApiService.getPopularMovies(1);
    
    // Filtrar apenas filmes com nota >= 7.5
    const filmesAltoRating = response.results.filter(
      (movie) => movie.vote_average >= 7.5
    );
    
    console.log('Filmes com nota >= 7.5:');
    filmesAltoRating.forEach((movie) => {
      console.log(`${movie.title}: ${movie.vote_average}`);
    });
  } catch (error) {
    console.error('Erro:', error);
  }
}

// COMO EXECUTAR OS EXEMPLOS:
// Descomente a linha abaixo e substitua pela função desejada
// exemploFilmesPopulares();

/* 
ESTRUTURA DE RESPOSTA DA API:

1. Lista de filmes (getPopularMovies, searchMovies, etc):
{
  page: 1,
  results: [
    {
      id: 123,
      title: "Nome do Filme",
      overview: "Sinopse do filme",
      poster_path: "/caminho.jpg",
      backdrop_path: "/caminho.jpg",
      release_date: "2024-01-15",
      vote_average: 8.5,
      vote_count: 1500,
      popularity: 450.5,
      genre_ids: [28, 12, 878],
      original_language: "en",
      adult: false
    }
  ],
  total_pages: 500,
  total_results: 10000
}

2. Detalhes do filme (getMovieDetails):
{
  id: 123,
  title: "Nome do Filme",
  overview: "Sinopse completa",
  poster_path: "/caminho.jpg",
  backdrop_path: "/caminho.jpg",
  release_date: "2024-01-15",
  vote_average: 8.5,
  vote_count: 1500,
  popularity: 450.5,
  budget: 200000000,
  revenue: 500000000,
  runtime: 142,
  genres: [
    { id: 28, name: "Ação" },
    { id: 12, name: "Aventura" }
  ],
  production_companies: [
    {
      id: 1,
      name: "Warner Bros.",
      logo_path: "/logo.png",
      origin_country: "US"
    }
  ],
  spoken_languages: [
    {
      english_name: "English",
      iso_639_1: "en",
      name: "English"
    }
  ],
  status: "Released",
  tagline: "Tagline do filme"
}
*/

export {
  exemploFilmesPopulares,
  exemploDetalhesFilme,
  exemploPesquisaFilmes,
  exemploFilmesMelhores,
  exemploFilmesEmCartaz,
  exemploProximosLancamentos,
  exemploPaginacao,
  exemploTratamentoErros,
  exemploBuscaAvancada,
  exemploFiltrarPorNota,
};
