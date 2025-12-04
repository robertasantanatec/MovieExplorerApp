import React, { useState, useEffect, useCallback } from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { Appbar, SegmentedButtons } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { movieApiService } from '../services/movieApi.service';
import { Movie, NavigationParams } from '../types/movie.types';
import { MovieCard } from '../components/MovieCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

type HomeScreenNavigationProp = NativeStackNavigationProp<NavigationParams, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

type MovieCategory = 'popular' | 'top_rated' | 'now_playing' | 'upcoming';

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<MovieCategory>('popular');

  const fetchMovies = useCallback(async (showLoading: boolean = true) => {
    try {
      if (showLoading) {
        setLoading(true);
      }
      setError(null);

      let response;
      switch (category) {
        case 'top_rated':
          response = await movieApiService.getTopRatedMovies();
          break;
        case 'now_playing':
          response = await movieApiService.getNowPlayingMovies();
          break;
        case 'upcoming':
          response = await movieApiService.getUpcomingMovies();
          break;
        default:
          response = await movieApiService.getPopularMovies();
      }

      setMovies(response.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar filmes');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [category]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchMovies(false);
  };

  const handleMoviePress = (movieId: number) => {
    navigation.navigate('MovieDetails', { movieId });
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value as MovieCategory);
  };

  const getCategoryLabel = (cat: MovieCategory): string => {
    const labels: Record<MovieCategory, string> = {
      popular: 'Populares',
      top_rated: 'Melhores',
      now_playing: 'Em Cartaz',
      upcoming: 'Em Breve',
    };
    return labels[cat];
  };

  if (loading && !refreshing) {
    return <LoadingSpinner message="Carregando filmes..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => fetchMovies()} />;
  }

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Movie Explorer" />
        <Appbar.Action 
          icon="magnify" 
          onPress={() => navigation.navigate('Search')} 
        />
      </Appbar.Header>

      <SegmentedButtons
        value={category}
        onValueChange={handleCategoryChange}
        buttons={[
          { value: 'popular', label: 'Populares', icon: 'fire' },
          { value: 'top_rated', label: 'Melhores', icon: 'star' },
          { value: 'now_playing', label: 'Cartaz', icon: 'movie' },
          { value: 'upcoming', label: 'Breve', icon: 'clock' },
        ]}
        style={styles.segmentedButtons}
      />

      <FlatList
        data={movies}
        renderItem={({ item }) => (
          <MovieCard movie={item} onPress={handleMoviePress} />
        )}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  segmentedButtons: {
    margin: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
});
