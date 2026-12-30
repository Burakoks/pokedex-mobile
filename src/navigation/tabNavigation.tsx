import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Pokedex from '../screens/pokedex';
import Regions from '../screens/regions';
import Favorites from '../screens/favorites';

import AppRoutes from '../utils/routes';
import Profile from '../screens/profile';
import TabBarIcon from '../components/navigation/tabBarIcon';

const TabNavigation: React.FC = () => {
  const Tab = createBottomTabNavigator();
  return (
    <Tab.Navigator screenOptions={({route}) => ({
        tabBarIcon:({focused,colori,size})=><TabBarIcon focused={focused} name={route.name}/>
    })}>
      <Tab.Screen name={AppRoutes.POKEDEX} component={Pokedex} />
      <Tab.Screen name={AppRoutes.REGIONS} component={Regions} />
      <Tab.Screen name={AppRoutes.FAVORITES} component={Favorites} />
      <Tab.Screen name={AppRoutes.PROFILE} component={Profile} />
    </Tab.Navigator>
  );
};

export default TabNavigation;
