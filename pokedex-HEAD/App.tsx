/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigation from './src/navigation/rootNavigation';

const App: React.FC = () => {
  return (
 <NavigationContainer>
      <RootNavigation />
    </NavigationContainer>
  );
};

export default App;
