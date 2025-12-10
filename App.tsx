/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useEffect} from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  LogBox,
  View,
} from 'react-native';

import StackNavigation from './src/navigation/StackNavigation';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from "./src/context/AuthContext";
import RNBootSplash from "react-native-bootsplash";
LogBox.ignoreAllLogs()
function App(): React.JSX.Element {

 React.useEffect(() => {
      RNBootSplash.hide({ fade: true });
  }, []);

  return (
    
    <AuthProvider>
      <NavigationContainer>
        <StackNavigation />
      </NavigationContainer>
      </AuthProvider>
  )
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  highlight: {
    fontWeight: '700',
  },
});

export default App;
