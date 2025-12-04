import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Keyboard } from 'react-native';
import { Appbar, Searchbar, Text } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { movieApiService } from '../services/movieApi.service';
import { Movie, NavigationParams } from '../types/movie.types';
import { MovieCard } from '../components/MovieCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

type SearchScreenNavigationProp = NativeStackNavigationProp<NavigationParams, 'Search'>;

interface SearchScreenProps {
  navigation: SearchScreenNavigationProp;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);

    if (query.trim().length === 0) {
      setMovies([]);
      setHasSearched(false);
      return;
    }

    if (query.trim().length < 3) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setHasSearched(true);
      Keyboard.dismiss();

      const response = await movieApiService.searchMovies({
        query: query.trim(),
        page: 1,
      });

      setMovies(response.results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar filmes');
    } finally {
      setLoading(false);
    }
  };

  const handleMoviePress = (movieId: number) => {
    navigation.navigate('MovieDetails', { movieId });
  };

  const renderEmptyState = () => {
    if (loading) {
      return null;
    }

    if (error) {
      return <ErrorMessage message={error} onRetry={() => handleSearch(searchQuery)} />;
    }

    if (!hasSearched) {
      return (
        <View style={styles.emptyState}>
          <Text variant="titleMedium" style={styles.emptyTitle}>
            🔍 Buscar Filmes
          </Text>
          <Text variant="bodyMedium" style={styles.emptyText}>
            Digite pelo menos 3 caracteres para começar a busca
          </Text>
        </View>
      );
    }

    if (movies.length === 0) {
      return (
        <View style={styles.emptyState}>
          <Text variant="titleMedium" style={styles.emptyTitle}>
            Nenhum resultado encontrado
          </Text>
          <Text variant="bodyMedium" style={styles.emptyText}>
            Tente buscar com outros termos
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Buscar Filmes" />
      </Appbar.Header>

      <Searchbar
        placeholder="Digite o nome do filme..."
        onChangeText={handleSearch}
        value={searchQuery}
        style={styles.searchbar}
        icon="magnify"
        clearIcon="close"
        autoCapitalize="none"
        autoCorrect={false}
      />

      {loading ? (
        <LoadingSpinner message="Buscando filmes..." />
      ) : (
        <FlatList
          data={movies}
          renderItem={({ item }) => (
            <MovieCard movie={item} onPress={handleMoviePress} />
          )}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={renderEmptyState}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchbar: {
    margin: 16,
    elevation: 2,
  },
  listContent: {
    paddingBottom: 16,
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    color: '#666',
    textAlign: 'center',
  },
});
