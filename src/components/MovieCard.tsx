import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Card, Text, Chip } from 'react-native-paper';
import { Movie } from '../types/movie.types';
import { getImageUrl } from '../config/api.config';

interface MovieCardProps {
  movie: Movie;
  onPress: (movieId: number) => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onPress }) => {
  const formatRating = (rating: number): string => {
    return rating.toFixed(1);
  };

  const formatDate = (dateString: string): string => {
    if (!dateString) return 'Data desconhecida';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { 
      year: 'numeric', 
      month: 'short' 
    });
  };

  const getRatingColor = (rating: number): string => {
    if (rating >= 8) return '#4CAF50';
    if (rating >= 6) return '#FF9800';
    return '#F44336';
  };

  return (
    <TouchableOpacity 
      onPress={() => onPress(movie.id)}
      activeOpacity={0.7}
    >
      <Card style={styles.card} mode="elevated">
        <View style={styles.container}>
          <Image
            source={{ uri: getImageUrl(movie.poster_path, 'poster') }}
            style={styles.poster}
            resizeMode="cover"
          />
          <View style={styles.contentContainer}>
            <Text 
              variant="titleMedium" 
              style={styles.title}
              numberOfLines={2}
            >
              {movie.title}
            </Text>
            
            <Text 
              variant="bodySmall" 
              style={styles.overview}
              numberOfLines={3}
            >
              {movie.overview || 'Sem descrição disponível.'}
            </Text>
            
            <View style={styles.metaContainer}>
              <Chip 
                icon="calendar" 
                style={styles.chip}
                compact
                textStyle={styles.chipText}
              >
                {formatDate(movie.release_date)}
              </Chip>
              
              <Chip 
                icon="star" 
                style={[
                  styles.chip, 
                  { backgroundColor: getRatingColor(movie.vote_average) }
                ]}
                compact
                textStyle={[styles.chipText, styles.ratingText]}
              >
                {formatRating(movie.vote_average)}
              </Chip>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 4,
  },
  container: {
    flexDirection: 'row',
    padding: 12,
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
  },
  contentContainer: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  overview: {
    color: '#666',
    lineHeight: 18,
    flex: 1,
  },
  metaContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  chip: {
    height: 28,
  },
  chipText: {
    fontSize: 11,
    marginVertical: 0,
  },
  ratingText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
