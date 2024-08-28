import {
  Text,
  View,
  SafeAreaView,
  Image,
  Alert,
  ActivityIndicator,
  Platform,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  TextInput,
  Animated,
} from 'react-native';
import GlobalStyle, {
  fullHeight,
  neoFontFamily,
} from './../../constants/GlobalStyle.js';
import PrimaryButton from './../../components/UI/PrimaryButton.js';
import PrimaryInput from './../../components/UI/PrimaryInput.js';
import Styles from './Login.style.js';

import PrimaryText from '../../components/UI/PrimaryText.js';

import DismissKeyBoard from '../../components/UI/DismissKeyboared.js';
import Radio from '../../components/UI/Radio.js';

import UseLogin from './UseLogin.js';
import styles from '../../components/UI/Dropdown/styles.js';
import {colors, commonStyles} from '../../utils/theme.js';
import {LinearGradient} from 'react-native-linear-gradient';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import SafeView from '../../components/UI/SafeView.js';
import {useEffect, useRef, useState} from 'react';
import {RouteName} from '../../constants/RouteName.js';
import Ionicons from 'react-native-vector-icons/Ionicons.js';

export default function Login({navigation}) {
  const [
    onLoginPress,
    onForgotPasswordPress,
    inputChangedHandler,
    formValues,
    isLogging,
    onResetPasswordPress,
    errorValues,
    gpl,
    setGpl,
    onGplLoginPress,
    onGplForgotPasswordPress,
    handlePlayBook,
  ] = UseLogin(navigation);
  const opacity = useRef(new Animated.Value(1)).current;
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const blink = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    blink.start();

    return () => blink.stop();
  }, [opacity]);

  return (
    <SafeView style={Styles.root}>
      <DismissKeyBoard>
        <ImageBackground
          source={require('../../assets/images/log.png')}
          style={{height: fullHeight}}>
          <ScrollView>
            <View
              style={[
                Styles.safeArea,
                Platform.OS === 'ios' && Styles.iosRoot,
              ]}>
              <View>
                <View style={Styles.headerContainer}>
                  <Image
                    style={Styles.headerImage}
                    source={require('./../../assets/images/logo.png')}
                  />
                </View>

                <View style={[Styles.container]}>
                  <View>
                    <Radio gpl={gpl} setGpl={setGpl} />

                    {!gpl ? (
                      <View>
                        <View style={Styles.gplLogin}>
                          <TextInput
                            // label="Enter Username"
                            style={Styles.nonGPLInput}
                            placeholderTextColor={colors.placeholder}
                            placeholder={'Enter Email Id'}
                            autoCapitalize={'none'}
                            autoComplete={'email'}
                            autoCorrect={false}
                            keyboardType={'email-address'}
                            onChangeText={inputChangedHandler.bind(
                              this,
                              'emailAddress',
                            )}
                            value={formValues?.emailAddress?.value}
                          />
                        </View>

                        {errorValues?.emailAddress?.value && (
                          <PrimaryText isBold isDanger>
                            {errorValues?.emailAddress?.value}
                          </PrimaryText>
                        )}
                        <View style={Styles.gplLogin1}>
                          <TextInput
                            // label="Enter Password"
                            style={Styles.nonGPLInput}
                            placeholderTextColor={colors.placeholder}
                            secureTextEntry={!showPassword}
                            placeholder={'Enter Password'}
                            autoCapitalize={'none'}
                            autoComplete={'password'}
                            autoCorrect={false}
                            onChangeText={inputChangedHandler.bind(
                              this,
                              'password',
                            )}
                            value={formValues?.password?.value}
                          />
                          <TouchableOpacity
                            style={{position: 'absolute', bottom: 8, right: 0}}
                            onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons
                              name={showPassword ? 'eye' : 'eye-off'}
                              size={24}
                              color={colors.black}
                            />
                          </TouchableOpacity>
                        </View>
                        {errorValues?.password?.value && (
                          <PrimaryText isBold isDanger>
                            {errorValues?.password?.value}
                          </PrimaryText>
                        )}

                        {isLogging && (
                          <View>
                            <ActivityIndicator
                              size={30}
                              color={colors.black}
                              paddingTop={10}
                            />
                          </View>
                        )}
                        {!isLogging && (
                          <PrimaryButton
                            title="Login"
                            buttonStyles={Styles.loginButton}
                            textColor={GlobalStyle.Colors.black}
                            textStyles={{
                              color: GlobalStyle.Colors.black,
                              fontFamily: 'open-sans-bold',
                            }}
                            // iconName="lock-open"
                            onPress={onLoginPress}
                          />
                        )}
                        <View style={Styles.passwordChangeContainer}>
                          <PrimaryText
                            isSemiBold
                            onPress={onForgotPasswordPress}
                            style={Styles.forgotPassword}>
                            Forgot Password ?
                          </PrimaryText>
                          <PrimaryText
                            isSemiBold
                            onPress={onResetPasswordPress}
                            style={Styles.forgotPassword}>
                            Reset Password
                          </PrimaryText>
                        </View>
                      </View>
                    ) : (
                      <View
                        style={{
                          backgroundColor: GlobalStyle.Colors.Transparent,
                        }}>
                        <View style={Styles.gplLoginGod}>
                          <View style={{flex: 1}}>
                            <TextInput
                              style={[Styles.GPLInput]}
                              placeholderTextColor={colors.placeholder}
                              placeholder={'Enter User Id'}
                              autoCapitalize={'none'}
                              autoComplete={'email'}
                              autoCorrect={false}
                              keyboardType={'email-address'}
                              onChangeText={inputChangedHandler.bind(
                                this,
                                'gplemailAddress',
                              )}
                              value={formValues?.gplemailAddress?.value}
                            />
                          </View>
                          <View style={Styles.text}>
                            <PrimaryText
                              isSemiBold
                              isSizeMedium
                              isColor={colors.black}>
                              @godrejproperties.com
                            </PrimaryText>
                          </View>
                        </View>

                        {errorValues?.gplemailAddress?.value && (
                          <PrimaryText isBold isDanger>
                            {errorValues?.gplemailAddress?.value}
                          </PrimaryText>
                        )}
                        <View style={Styles.gplLoginGod}>
                          <View style={{flex: 1}}>
                            <TextInput
                              style={Styles.GPLInput}
                              secureTextEntry={!showPassword}
                              placeholderTextColor={colors.placeholder}
                              placeholder={'Enter Password'}
                              autoCapitalize={'none'}
                              autoComplete={'password'}
                              autoCorrect={false}
                              onChangeText={inputChangedHandler.bind(
                                this,
                                'gplpassword',
                              )}
                              value={formValues?.gplpassword?.value}
                            />
                          </View>
                          <TouchableOpacity
                            style={{position: 'absolute', bottom: 8, right: 0}}
                            onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons
                              name={showPassword ? 'eye' : 'eye-off'}
                              size={24}
                              color={colors.black}
                            />
                          </TouchableOpacity>
                        </View>
                        {errorValues?.gplpassword?.value && (
                          <PrimaryText isBold isDanger>
                            {errorValues?.gplpassword?.value}
                          </PrimaryText>
                        )}

                        {isLogging && (
                          <ActivityIndicator size={30} color={colors.black} />
                        )}
                        {!isLogging && (
                          <PrimaryButton
                            title="Login"
                            textColor={colors.white}
                            buttonStyles={Styles.loginButton}
                            textStyles={{
                              // color: GlobalStyle.Colors.black,
                              fontFamily: neoFontFamily.semibold,
                            }}
                            // iconName="lock-open"
                            onPress={onGplLoginPress}
                          />
                        )}
                        <View style={Styles.passwordChangeContainer}>
                          <PrimaryText
                            isSemiBold
                            onPress={onGplForgotPasswordPress}
                            style={Styles.forgotPassword}>
                            Forgot Password ?
                          </PrimaryText>
                          <PrimaryText
                            isSemiBold
                            onPress={() => navigation.navigate(RouteName.OTP)}
                            style={Styles.forgotPassword}>
                            OTP Login
                          </PrimaryText>
                        </View>
                      </View>
                    )}
                    <PrimaryText isColor={colors.black} isBold isCenter>
                      v2.1.4
                    </PrimaryText>
                  </View>
                </View>
              </View>
              {/* <TouchableOpacity
                onPress={handlePlayBook}
                style={[Styles.card1, commonStyles.shadowElevation_2]}>
                <ImageBackground
                  source={require('../../assets/images/bg2.jpg')}
                  style={Styles.bgImg}
                  imageStyle={Styles.bgImg}>
                  <LinearGradient
                    colors={[
                      'rgba(0, 0, 0, 0.9)', // Darker on the left side
                      'rgba(0, 0, 0, 0.6)', // Gradual transition
                      'rgba(0, 0, 0, 0.3)',
                      'transparent',
                    ]}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={Styles.gradientOverlay}
                  />
                  <View style={Styles.cardContent}>
                    <View>
                      <PrimaryText isWhite size_28 isBold paddingTop={4}>
                        Alchemy Playbook
                      </PrimaryText>
                      <PrimaryText
                        isWhite
                        size_14
                        isBold
                        paddingTop={12}
                        paddingBottom={8}>
                        The Quality Play Book- Your One Stop {'\n'} Access to
                        CTQs, Checklists & SOP videos.
                      </PrimaryText>
                    </View>
                    <TouchableOpacity
                      style={{
                        marginTop: 8,
                        backgroundColor: colors.btn,
                        width: 120,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: 4,
                        marginBottom:8
                      }}
                      onPress={handlePlayBook}>
                        <Animated.View style={{  opacity }} >
                      <PrimaryText
                        isWhite
                        size_12
                        isBold
                        paddingTop={8}
                        paddingBottom={8}>
                        Click Here
                      </PrimaryText>
                      </Animated.View>
                    </TouchableOpacity>
                  </View>
                </ImageBackground>
              </TouchableOpacity> */}

              <View style={{paddingBottom: 72}}>
                <PrimaryText isBold isCenter paddingBottom={8}>
                  Feel free to reach out to us.
                </PrimaryText>
                <PrimaryText isBold isCenter>
                  GPLQualityApp@godrejproperties.com
                </PrimaryText>
              </View>
            </View>
          </ScrollView>
        </ImageBackground>
      </DismissKeyBoard>
    </SafeView>
  );
}
