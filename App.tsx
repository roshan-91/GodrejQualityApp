/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {LogBox} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';

import RootNavigation from './src/routers/root/RootNavigation';
import {createNavigationContainerRef} from '@react-navigation/native';
import {Provider} from 'react-redux';
import store from './src/store';
import Toast from 'react-native-toast-message';

const App = () => {
  LogBox.ignoreLogs(['Warning: ...']); // Ignore log notification by message
  LogBox.ignoreAllLogs();
  return (
    <Provider store={store}>
      <NavigationContainer ref={createNavigationContainerRef}>
      
          <SafeAreaProvider>
            <RootNavigation />
          </SafeAreaProvider>
       
      </NavigationContainer>
      <Toast />
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({});
