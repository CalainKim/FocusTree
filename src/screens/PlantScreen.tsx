import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Plant } from '../components/Plant';
import { colors } from '../theme';

export const PlantScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Plant />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
