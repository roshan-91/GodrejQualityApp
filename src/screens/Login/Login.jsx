import {
  View,
  Image,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
} from 'react-native';
import GlobalStyle, {neoFontFamily} from './../../constants/GlobalStyle.js';
import PrimaryButton from './../../components/UI/PrimaryButton.js';
import Styles from './Login.style.js';
import PrimaryText from '../../components/UI/PrimaryText.js';
import DismissKeyBoard from '../../components/UI/DismissKeyboared.js';
import UseLogin from './UseLogin.js';
import {colors, commonStyles, platformAndroid} from '../../utils/theme.js';
import Ionicons from 'react-native-vector-icons/Ionicons.js';
import {androidVersion} from '../../constants/Enums.js';
import {useEffect, useRef, useState} from 'react';
import IosLogin from './PlatformbaseLogin/IosLogin.jsx';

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
    onMicrosftLogin,
  ] = UseLogin(navigation);

  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={Styles.root}>
      <DismissKeyBoard>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Image
            source={require('../../assets/images/bglog.png')}
            style={Styles.bgImgs}
          />

          <View style={Styles.safeArea}>
            <View>
              <PrimaryText isSemiBold size_24 paddingTop={28}>
                Let's
                <PrimaryText isBold size_24 isColor={'#4187CE'}>
                  {' Sign In'}
                </PrimaryText>
              </PrimaryText>
              <PrimaryText isColor={colors.grayDark} paddingTop={12}>
                Track and manage construction activities with real-time project
                updates and quality checks.
              </PrimaryText>
              {platformAndroid ? (
                <View style={{paddingTop: 16}}>
                  <PrimaryText isSemiBold isColor={colors.pri}>
                    GPL User
                  </PrimaryText>
                  <TouchableOpacity
                    onPress={onMicrosftLogin}
                    style={[
                      Styles.microsoftLogin,
                      commonStyles.shadowElevation_5,
                    ]}>
                    <Image
                      source={require('../../assets/Icons/micro.png')}
                      height={24}
                      width={24}
                      style={Styles.imgMicro}
                    />
                    <PrimaryText isWhite isSemiBold>
                      Login With Microsoft
                    </PrimaryText>
                  </TouchableOpacity>

                  <PrimaryText isSemiBold isColor={colors.pri}>
                    Non GPL User
                  </PrimaryText>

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

                  <PrimaryText isBold isCenter paddingTop={12}>
                    {'v' + androidVersion}
                  </PrimaryText>
                </View>
              ) : (
                <IosLogin navigation={navigation} />
              )}
            </View>

            <View style={{paddingBottom: 72}}>
              <Image
                source={require('../../assets/images/logc.png')}
                style={Styles.imgs}
              />
              <PrimaryText isBold isCenter paddingBottom={8}>
                Feel free to reach out to us.
              </PrimaryText>

              <PrimaryText isBold isCenter>
                GPLQualityApp@godrejproperties.com
              </PrimaryText>
            </View>
          </View>
        </ScrollView>
      </DismissKeyBoard>
    </View>
  );
}
