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
    handlePlayBook
  ] = UseLogin(navigation);

  return (
    <DismissKeyBoard style={Styles.root}>
      <ImageBackground
        source={require('../../assets/images/log.png')}
        style={{height: fullHeight}}>
        <ScrollView>
          <View
            style={[Styles.safeArea, Platform.OS === 'ios' && Styles.iosRoot]}>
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
                        <PrimaryInput
                          // label="Enter Username"
                          customStyle={Styles.inputStyles1}
                          placeholderTextColor={colors.placeholder}
                          textInputConfig={{
                            placeholder: 'Enter Email Id',
                            autoCapitalize: 'none',
                            autoComplete: 'email',
                            autoCorrect: false,
                            keyboardType: 'email-address',
                            onChangeText: inputChangedHandler.bind(
                              this,
                              'emailAddress',
                            ),
                            value: formValues?.emailAddress?.value,
                          }}
                        />
                      </View>

                      {errorValues?.emailAddress?.value && (
                        <PrimaryText isBold isDanger>
                          {errorValues?.emailAddress?.value}
                        </PrimaryText>
                      )}
                      <View style={Styles.gplLogin1}>
                        <PrimaryInput
                          // label="Enter Password"
                          customStyle={Styles.inputStyles1}
                          placeholderTextColor={colors.placeholder}
                          password={true}
                          textInputConfig={{
                            placeholder: 'Enter Password',

                            autoCapitalize: 'none',
                            autoComplete: 'password',
                            autoCorrect: false,
                            onChangeText: inputChangedHandler.bind(
                              this,
                              'password',
                            ),
                            value: formValues?.password?.value,
                          }}
                        />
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
                      style={{backgroundColor: GlobalStyle.Colors.Transparent}}>
                      <View style={Styles.gplLogin}>
                        <PrimaryInput
                          // label="Enter GPL User Id"
                          customStyle={Styles.inputStyles1}
                          //   invalid={!formValues.emailAddress.isValid}
                          placeholderTextColor={colors.placeholder}
                          textInputConfig={{
                            placeholder: 'Enter User Ids',
                            autoCapitalize: 'none',
                            autoComplete: 'email',
                            autoCorrect: false,
                            keyboardType: 'email-address',
                            onChangeText: inputChangedHandler.bind(
                              this,
                              'gplemailAddress',
                            ),
                            value: formValues?.gplemailAddress?.value,
                          }}
                        />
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
                      <View style={Styles.gplLogin1}>
                        <PrimaryInput
                          // label="Enter Password"
                          customStyle={Styles.inputStyles1}
                          password={true}
                          placeholderTextColor={colors.placeholder}
                          textInputConfig={{
                            placeholder: 'Enter Password',

                            autoCapitalize: 'none',
                            autoComplete: 'password',
                            autoCorrect: false,
                            onChangeText: inputChangedHandler.bind(
                              this,
                              'gplpassword',
                            ),
                            value: formValues?.gplpassword?.value,
                          }}
                        />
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
                      </View>
                    </View>
                  )}
                  <PrimaryText
                    isColor={colors.black}
                    isBold
                    isCenter
                    paddingTop={12}>
                    v2.0.0
                  </PrimaryText>
                </View>
              </View>
            </View>
            {/* <TouchableOpacity
            onPress={handlePlayBook}
              style={[Styles.card1, commonStyles.shadowElevation_2]}>
              <ImageBackground
                source={require('../../assets/images/f1.jpg')}
                style={Styles.bgImg}
                imageStyle={Styles.bgImg}>
                <LinearGradient
                  colors={[
                    'rgba(0, 0, 0, 0.8)',
                    'rgba(0, 0, 0, 0.3)',
                    'transparent',
                  ]}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 0}}
                  style={styles.gradientOverlay}
                />
                <View style={Styles.cardContent}>
                  <View>
                    <PrimaryText isWhite size_18 isBold paddingTop={12}>
                      Playbook
                    </PrimaryText>
                    <PrimaryText
                      isWhite
                      size_12
                      isSemiBold
                      paddingTop={4}
                      paddingBottom={8}>
                      Provides detailed instructional videos{'\n'}to ensure
                      consistent,{'\n'}efficient work practices.
                    </PrimaryText>
                  </View>
                </View>
              </ImageBackground>
            </TouchableOpacity> */}

            {/* <TouchableOpacity style={Styles.card1}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <PrimaryText isBold paddingRight={4}>
                  Playbook
                </PrimaryText>
                <MaterialCommunityIcons
                  name="arrow-right-thin"
                  size={28}
                  color={colors.black}
                />
              </View>
            </TouchableOpacity> */}

            <View style={{paddingBottom: 80}}>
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
  );
}
