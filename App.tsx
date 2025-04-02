/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  Linking,
  Alert,
  Platform,
} from 'react-native';
import React, {useEffect} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {LogBox} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';

import RootNavigation from './src/routers/root/RootNavigation';
import {createNavigationContainerRef} from '@react-navigation/native';
import {Provider} from 'react-redux';
import store from './src/store';
import Toast from 'react-native-toast-message';
import {colors, platformIos} from './src/utils/theme';
import {
  Dynatrace,
  DataCollectionLevel,
  UserPrivacyOptions,
} from '@dynatrace/react-native-plugin';

const App = () => {
  LogBox.ignoreLogs(['Warning: ...']);
  LogBox.ignoreAllLogs();
  let privacyConfig = new UserPrivacyOptions(
    DataCollectionLevel.UserBehavior,
    true,
  );

  Dynatrace.applyUserPrivacyOptions(privacyConfig);

  return (
    <Provider store={store}>
      <StatusBar
        backgroundColor={colors.app_bg}
        animated={true}
        barStyle={'dark-content'}
      />

      <NavigationContainer ref={createNavigationContainerRef}>
        <SafeAreaProvider>
          <RootNavigation />
        </SafeAreaProvider>
      </NavigationContainer>
      <Toast position="top" visibilityTime={3000} autoHide={true} />
    </Provider>
  );
};

export default App;

const styles = StyleSheet.create({});
