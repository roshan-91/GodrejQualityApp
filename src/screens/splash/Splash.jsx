import {
  StyleSheet,
  Image,
  ImageBackground,
  BackHandler,
} from 'react-native';
import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import FadeInView from '../../animation/FadeInView';
import { platformIos, sizeRatio } from '../../utils/theme';
import { RouteName } from '../../constants/RouteName';
import * as LocalStorage from '../../store/LocalStorage';
import { sessionActions } from '../../store/session.store';


const AppIcon = require('../../assets/images/logo.png');
const bgImg = require('../../assets/images/splashbg.png');

const Splash = ({ navigation }) => {
  const dispatch = useDispatch()


  useEffect(() => {
    const getSessionData = async () => {
      const sessionData = await LocalStorage.GetData('session');


      setTimeout(() => {
        if (sessionData?.IsLoggedIn === true) {
          dispatch(sessionActions.Login(sessionData));
          navigation.replace(RouteName.App);
          // navigation.replace(RouteName.Auth);
        } else {
          // navigation.replace(RouteName.App);
          navigation.replace(RouteName.Auth);
        }
      }, 500);
    };

    getSessionData();

   
  }, [navigation]);

  return (
    <ImageBackground source={bgImg} style={styles.container}>
      <FadeInView duration={3000}>
        <Image source={AppIcon} style={styles.appIcon} />
      </FadeInView>
    </ImageBackground>
  );
};

export default Splash;

const AppIconSize = 100 * sizeRatio;
const styles = StyleSheet.create({
  container: {
    flex: 1,

    objectFit: 'contain',
    alignItems: 'center',
  },
  appIcon: {
    width: AppIconSize,
    height: AppIconSize,
    backgroundColor: 'transparent',
    objectFit: 'contain',
    marginTop: platformIos ? 40 : 20,
  },
});
