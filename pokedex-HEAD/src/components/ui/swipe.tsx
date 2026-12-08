import React from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';
import { SwipeProps } from '../../models/ui/swipeProps';
import AppColors from '../../theme/colors';

const Swipe: React.FC<SwipeProps> = ({ screens, section }) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: screens }).map((_, index) => {
        return (
          <View
            key={index}
            style={
              index == section ? styles.activeSection : styles.pasiveSection
            }
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  activeSection: {
    width: 28,
    height: 9,
    backgroundColor: AppColors.Azul,
    borderRadius: 100,
    marginHorizontal: 5,
  },
  pasiveSection: {
    width: 9,
    height: 9,
    backgroundColor: AppColors.Flying2,
    borderRadius: 100,
    marginHorizontal: 5,
  },
});

export default Swipe;
