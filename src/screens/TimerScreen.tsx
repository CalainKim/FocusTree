import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Timer } from '../components/Timer';

export const TimerScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Timer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
});
