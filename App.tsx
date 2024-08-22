/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {StyleSheet, Text, View, StatusBar , Linking, Alert, Platform} from 'react-native';
import React, {useEffect} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {LogBox, PermissionsAndroid} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';

import RootNavigation from './src/routers/root/RootNavigation';
import {createNavigationContainerRef} from '@react-navigation/native';
import {Provider} from 'react-redux';
import store from './src/store';
import Toast from 'react-native-toast-message';
import {colors, platformIos} from './src/utils/theme';
import messaging from '@react-native-firebase/messaging';

const App = () => {
  LogBox.ignoreLogs(['Warning: ...']);
  LogBox.ignoreAllLogs();
  
  
  // useEffect(() => {
  //   const unsubscribe = messaging().onMessage(async remoteMessage => {
  //     Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
  //   });

  //   return unsubscribe;
  // }, []);
  

  // useEffect(() => {
  //   const requestUserPermission = async () => {
  //     if(platformIos){
  //       return
  //     }

  //     PermissionsAndroid.request(
  //       PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
  //     );
  //     const authStatus = await messaging().requestPermission();
  //     const enabled =
  //       authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
  //       authStatus === messaging.AuthorizationStatus.PROVISIONAL;
  //     console.log(enabled);

  //     if (enabled) {

  //       const token = await messaging().getToken();
  //       console.log('FCM token:', token);
  //     }
  //   };

  //   requestUserPermission();
  // }, []);
  return (
    <Provider store={store}>
      <StatusBar
        backgroundColor={colors.bg}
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
