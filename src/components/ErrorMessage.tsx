import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, Icon } from 'react-native-paper';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onRetry 
}) => {
  return (
    <View style={styles.container}>
      <Icon source="alert-circle-outline" size={64} color="#F44336" />
      <Text variant="titleMedium" style={styles.title}>
        Ops! Algo deu errado
      </Text>
      <Text variant="bodyMedium" style={styles.message}>
        {message}
      </Text>
      {onRetry && (
        <Button 
          mode="contained" 
          onPress={onRetry}
          style={styles.button}
          icon="refresh"
        >
          Tentar Novamente
        </Button>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    marginTop: 16,
    fontWeight: 'bold',
  },
  message: {
    marginTop: 8,
    textAlign: 'center',
    color: '#666',
  },
  button: {
    marginTop: 24,
  },
});
