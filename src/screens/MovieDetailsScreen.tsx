import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import {
  Appbar,
  Text,
  Chip,
  Divider,
  Surface,
  Icon,
} from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { movieApiService } from '../services/movieApi.service';
import { MovieDetails, NavigationParams } from '../types/movie.types';
import { getImageUrl } from '../config/api.config';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';

const { width } = Dimensions.get('window');

type MovieDetailsScreenNavigationProp = NativeStackNavigationProp<
  NavigationParams,
  'MovieDetails'
>;
type MovieDetailsScreenRouteProp = RouteProp<NavigationParams, 'MovieDetails'>;

interface MovieDetailsScreenProps {
  navigation: MovieDetailsScreenNavigationProp;
  route: MovieDetailsScreenRouteProp;
}

export const MovieDetailsScreen: React.FC<MovieDetailsScreenProps> = ({
  navigation,
  route,
}) => {
  const { movieId } = route.params;
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMovieDetails();
  }, [movieId]);

  const fetchMovieDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await movieApiService.getMovieDetails(movieId);
      setMovie(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar detalhes');
    } finally {
      setLoading(false);
    }
  };

  const formatRuntime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}min`;
  };

  const formatMoney = (amount: number): string => {
    if (amount === 0) return 'N/A';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    if (!dateString) return 'Data desconhecida';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  if (loading) {
    return <LoadingSpinner message="Carregando detalhes..." />;
  }

  if (error || !movie) {
    return (
      <>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => navigation.goBack()} />
          <Appbar.Content title="Detalhes" />
        </Appbar.Header>
        <ErrorMessage message={error || 'Filme não encontrado'} onRetry={fetchMovieDetails} />
      </>
    );
  }

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={movie.title} />
      </Appbar.Header>

      <ScrollView showsVerticalScrollIndicator={false}>
        {movie.backdrop_path && (
          <Image
            source={{ uri: getImageUrl(movie.backdrop_path, 'backdrop') }}
            style={styles.backdrop}
            resizeMode="cover"
          />
        )}

        <View style={styles.content}>
          <View style={styles.headerSection}>
            <Image
              source={{ uri: getImageUrl(movie.poster_path, 'poster') }}
              style={styles.poster}
              resizeMode="cover"
            />

            <View style={styles.headerInfo}>
              <Text variant="headlineSmall" style={styles.title}>
                {movie.title}
              </Text>

              {movie.tagline && (
                <Text variant="bodyMedium" style={styles.tagline}>
                  "{movie.tagline}"
                </Text>
              )}

              <View style={styles.ratingContainer}>
                <Icon source="star" size={24} color="#FFD700" />
                <Text variant="titleLarge" style={styles.rating}>
                  {movie.vote_average.toFixed(1)}
                </Text>
                <Text variant="bodySmall" style={styles.voteCount}>
                  ({movie.vote_count} votos)
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.genresContainer}>
            {movie.genres.map((genre) => (
              <Chip key={genre.id} style={styles.genreChip} compact>
                {genre.name}
              </Chip>
            ))}
          </View>

          <Surface style={styles.infoCard} elevation={1}>
            <View style={styles.infoRow}>
              <InfoItem icon="calendar" label="Lançamento" value={formatDate(movie.release_date)} />
              <InfoItem icon="clock" label="Duração" value={formatRuntime(movie.runtime)} />
            </View>
            <Divider style={styles.divider} />
            <View style={styles.infoRow}>
              <InfoItem icon="cash" label="Orçamento" value={formatMoney(movie.budget)} />
              <InfoItem icon="trending-up" label="Receita" value={formatMoney(movie.revenue)} />
            </View>
          </Surface>

          <View style={styles.section}>
            <Text variant="titleLarge" style={styles.sectionTitle}>
              Sinopse
            </Text>
            <Text variant="bodyMedium" style={styles.overview}>
              {movie.overview || 'Sem sinopse disponível.'}
            </Text>
          </View>

          {movie.production_companies.length > 0 && (
            <View style={styles.section}>
              <Text variant="titleLarge" style={styles.sectionTitle}>
                Produtoras
              </Text>
              {movie.production_companies.map((company) => (
                <Text key={company.id} variant="bodyMedium" style={styles.companyText}>
                  • {company.name} ({company.origin_country})
                </Text>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

interface InfoItemProps {
  icon: string;
  label: string;
  value: string;
}

const InfoItem: React.FC<InfoItemProps> = ({ icon, label, value }) => (
  <View style={styles.infoItem}>
    <Icon source={icon} size={20} color="#666" />
    <View style={styles.infoTextContainer}>
      <Text variant="bodySmall" style={styles.infoLabel}>
        {label}
      </Text>
      <Text variant="bodyMedium" style={styles.infoValue}>
        {value}
      </Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  backdrop: {
    width: width,
    height: width * 0.56,
    backgroundColor: '#e0e0e0',
  },
  content: {
    padding: 16,
  },
  headerSection: {
    flexDirection: 'row',
    marginTop: -50,
    marginBottom: 16,
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
    elevation: 4,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'flex-end',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  tagline: {
    fontStyle: 'italic',
    color: '#666',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  rating: {
    fontWeight: 'bold',
    marginLeft: 4,
  },
  voteCount: {
    color: '#666',
    marginLeft: 4,
  },
  genresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  genreChip: {
    backgroundColor: '#e3f2fd',
  },
  infoCard: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoTextContainer: {
    marginLeft: 8,
  },
  infoLabel: {
    color: '#666',
  },
  infoValue: {
    fontWeight: '600',
  },
  divider: {
    marginVertical: 12,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  overview: {
    lineHeight: 22,
    color: '#333',
  },
  companyText: {
    marginBottom: 4,
    color: '#666',
  },
});
