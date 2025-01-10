import {
  StyleSheet,
  Image,
  View,
  Animated,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {LinearGradient} from 'react-native-linear-gradient';
import FadeInView from '../../animation/FadeInView';
import {colors, fullWidth, sizeRatio} from '../../utils/theme';
import {RouteName} from '../../constants/RouteName';
import * as LocalStorage from '../../store/LocalStorage';
import {sessionActions} from '../../store/session.store';
import PrimaryButton from '../../components/UI/PrimaryButton';
import {neoFontFamily, size} from '../../constants/GlobalStyle';
import PrimaryText from '../../components/UI/PrimaryText';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {
  Dynatrace,
  DataCollectionLevel,
  UserPrivacyOptions,
} from '@dynatrace/react-native-plugin';

const AppIcon = require('../../assets/images/logo.png');

const Splash = ({navigation}) => {
  const dispatch = useDispatch();
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const logoAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(0)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;

  // useEffect(() => {
  //   // Start the logo animation after 3 seconds
  //   const startLogoAnimation = () => {
  //     setTimeout(() => {
  //       Animated.parallel([
  //         Animated.timing(logoAnim, {
  //           toValue: 1,
  //           duration: 500,
  //           useNativeDriver: true,
  //         }),
  //         Animated.timing(buttonAnim, {
  //           toValue: 1,
  //           duration: 500,
  //           useNativeDriver: true,
  //         }),
  //         Animated.timing(buttonOpacity, {
  //           toValue: 1,
  //           duration: 500,
  //           useNativeDriver: true,
  //         }),
  //       ]).start(async () => {
  //         const sessionData = await LocalStorage.GetData('session');
  //         if (sessionData?.IsLoggedIn === true) {
  //           dispatch(sessionActions.Login(sessionData));
  //           navigation.replace(RouteName.App);
  //         }
  //         else{
  //           navigation.replace(RouteName.Auth);

  //         }
  //       });
  //     }, 2000);
  //   };

  //   startLogoAnimation();
  // }, [navigation]);

  const handleLogin = async () => {
    const sessionData = await LocalStorage.GetData('session');
    if (sessionData?.IsLoggedIn === true) {
      dispatch(sessionActions.Login(sessionData));
      navigation.replace(RouteName.App);
    } else {
      navigation.replace(RouteName.Auth);
    }
  };

  const logoTranslateY = logoAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -50], // Adjust this value to set how much the logo moves up
  });

  const buttonTranslateY = buttonAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [50, 0],
  });

  const handlePlayBook = () => {
    // navigation.navigate(RouteName.ViewSop)
    navigation.navigate(RouteName.App, {screen: RouteName.ViewSop});
  };

  useEffect(() => {
    const asyncFunction = async () => {
      const sessionData = await LocalStorage.GetData('session');

      Dynatrace.identifyUser(sessionData.UserId);
      if (sessionData?.IsLoggedIn === true) {
        dispatch(sessionActions.Login(sessionData));
        navigation.replace(RouteName.App);
      } else {
        navigation.replace(RouteName.Auth);
      }
    };

    const timer = setTimeout(() => {
      asyncFunction();
    }, 2000);
    return () => clearTimeout(timer);
  }, [dispatch, navigation]);

  return (
    <View style={styles.container}>
      <FadeInView duration={3000}>
        <View>
          <Image source={AppIcon} style={styles.appIcon} />
        </View>
      </FadeInView>

      {/* <Animated.View
        style={{
          transform: [{translateY: buttonTranslateY}],
          opacity: buttonOpacity,
          justifyContent: 'center',
          alignItems: 'center',
          flex: 1,
        }}>
        <TouchableOpacity onPress={handleLogin} style={styles.card}>
          <ImageBackground
            source={require('../../assets/images/bg1.png')}
            style={styles.bgImg}
            imageStyle={styles.bgImg}>
            <LinearGradient
              colors={['rgba(0, 0, 0, 0.8)', 'rgba(0, 0, 0, 0.3)', 'transparent']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.gradientOverlay}
            />
            <View style={styles.cardContent}>
              <View>
                <PrimaryText isWhite size_24 isBold paddingTop={12}>GPL Quality</PrimaryText>
                <PrimaryText isWhite size_14 isSemiBold paddingTop={12}>
                Ensure top-notch construction standards with our Quality App, featuring inspection tools, defect tracking, and compliance management—all in one convenient platform.
                </PrimaryText>
              </View>
              <View style={styles.bottomText}>
                <PrimaryText isWhite size_24 isBold paddingRight={4}>Proceed To Login</PrimaryText>
                <MaterialCommunityIcons name='arrow-right-thin' size={28} color={colors.white} />
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity> 

        <TouchableOpacity onPress={handlePlayBook} style={styles.card1}>
          <ImageBackground
            source={require('../../assets/images/bg2.jpg')}
            style={styles.bgImg}
            imageStyle={styles.bgImg}>
            <LinearGradient
              colors={['rgba(0, 0, 0, 0.8)', 'rgba(0, 0, 0, 0.3)', 'transparent']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.gradientOverlay}
            />
            <View style={styles.cardContent}>
              <View>
                <PrimaryText isWhite size_24 isBold paddingTop={12}>Playbook</PrimaryText>
                <PrimaryText isWhite size_14 isSemiBold paddingTop={12}>
                Provides detailed instructional videos{'\n'}to ensure consistent,{'\n'}efficient work practices.
                </PrimaryText>
              </View>
              <View style={styles.bottomText}>
                <PrimaryText isWhite isBold paddingRight={4}>Playbook</PrimaryText>
                <MaterialCommunityIcons name='arrow-right-thin' size={28} color={colors.white} />
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      </Animated.View> */}
    </View>
  );
};

export default Splash;

const AppIconSize = 100 * sizeRatio;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center', // Center the logo initially
    backgroundColor: colors.white,
    paddingVertical: 120,
  },
  card: {
    flex: 1,
    marginTop: 18,
    width: fullWidth * 0.8,
    borderRadius: 8,
    overflow: 'hidden',
    // maxHeight:300
  },
  card1: {
    flex: 0.65,
    marginTop: 18,
    width: fullWidth * 0.8,
    borderRadius: 8,
    overflow: 'hidden',
    // maxHeight:300
  },
  bgImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 8,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 8,
  },
  cardContent: {
    flex: 1,
    borderRadius: 8,
    overflow: 'hidden',
    padding: 12,
    justifyContent: 'space-between',
  },

  appIcon: {
    width: fullWidth * 0.38,
    height: fullWidth * 0.38,
    backgroundColor: 'transparent',
  },
  bottomText: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
