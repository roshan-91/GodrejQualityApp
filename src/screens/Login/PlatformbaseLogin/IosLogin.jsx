import {
  View,
  Image,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
} from 'react-native';
import useLogin from '../UseLogin';
import Styles from '../Login.style';
import PrimaryText from '../../../components/UI/PrimaryText';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import {useRef, useState, useEffect} from 'react';
import GlobalStyle, {neoFontFamily} from '../../../constants/GlobalStyle';
import {colors} from '../../../utils/theme';
import Radio from '../../../components/UI/Radio';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons.js';
import {androidVersion} from '../../../constants/Enums';
import {RouteName} from '../../../constants/RouteName';

export default function IosLogin({navigation}) {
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
  ] = useLogin(navigation);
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
    <View style={{paddingTop: 16}}>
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
              onChangeText={inputChangedHandler.bind(this, 'emailAddress')}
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
              onChangeText={inputChangedHandler.bind(this, 'password')}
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
              textColor={GlobalStyle.Colors.white}
              textStyles={{
                color: GlobalStyle.Colors.white,
                fontFamily: neoFontFamily.semibold,
                fontSize: 14,
              }}
              // iconName="lock-open"
              onPress={onLoginPress}
            />
          )}
          <View style={Styles.passwordChangeContainer}>
            <PrimaryText
              isSemiBold
              onPress={onForgotPasswordPress}
              style={Styles.forgotPassword}
              isColor={colors.pri}>
              Forgot Password ?
            </PrimaryText>
            <PrimaryText
              isColor={'#4187CE'}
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
                onChangeText={inputChangedHandler.bind(this, 'gplemailAddress')}
                value={formValues?.gplemailAddress?.value}
              />
            </View>
            <View style={Styles.text}>
              <PrimaryText isSemiBold isSizeMedium isColor={colors.black}>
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
                onChangeText={inputChangedHandler.bind(this, 'gplpassword')}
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

          {isLogging && <ActivityIndicator size={30} color={colors.black} />}
          {!isLogging && (
            <PrimaryButton
              title="Login"
              textColor={colors.white}
              buttonStyles={Styles.loginButton}
              textStyles={{
                fontSize: 14,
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
              style={Styles.forgotPassword}
              isColor={colors.pri}>
              Forgot Password ?
            </PrimaryText>
            <PrimaryText
              isColor={'#4187CE'}
              isSemiBold
              onPress={() => navigation.navigate(RouteName.OTP)}
              style={Styles.forgotPassword}>
              OTP Login
            </PrimaryText>
          </View>
        </View>
      )}
    </View>
  );
}
