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
} from "react-native";
import GlobalStyle, { fullHeight } from "./../../constants/GlobalStyle.js";
import PrimaryButton from "./../../components/UI/PrimaryButton.js";
import PrimaryInput from "./../../components/UI/PrimaryInput.js";
import Styles from "./Login.style.js";

import PrimaryText from "../../components/UI/PrimaryText.js";

import DismissKeyBoard from "../../components/UI/DismissKeyboared.js";
import Radio from "../../components/UI/Radio.js";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import UseLogin from "./UseLogin.js";

export default function Login({ navigation }) {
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
  ] = UseLogin(navigation);

  return (
    <DismissKeyBoard>
      <ScrollView>
        <ImageBackground
          source={require("../../assets/loginbg.jpg")}
          alt="Log Img"
          style={{
            flex: 1,
            resizeMode: "stretch",

            height: fullHeight,
          }}
        >
          <View
            style={[Styles.safeArea, Platform.OS === "ios" && Styles.iosRoot]}
          >
            <View style={Styles.headerContainer}>
              <Image
                style={Styles.headerImage}
                source={require("./../../assets/images/godrej_title.png")}
              />
            </View>

            <View style={Styles.container}>
              <View>
                <Radio gpl={gpl} setGpl={setGpl} />

                {!gpl ? (
                  <View>
                    <View style={Styles.gplLogin}>
                      <PrimaryInput
                        // label="Enter Username"
                        customStyle={Styles.inputStyles1}
                        placeholderTextColor={GlobalStyle.Colors.white}
                        textInputConfig={{
                          placeholder: "Enter Email Id",
                          autoCapitalize: "none",
                          autoComplete: "email",
                          autoCorrect: false,
                          keyboardType: "email-address",
                          onChangeText: inputChangedHandler.bind(
                            this,
                            "emailAddress"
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
                        placeholderTextColor={GlobalStyle.Colors.white}
                        password={true}
                        textInputConfig={{
                          placeholder: "Enter Password",

                          autoCapitalize: "none",
                          autoComplete: "password",
                          autoCorrect: false,
                          onChangeText: inputChangedHandler.bind(
                            this,
                            "password"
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
                          color={GlobalStyle.Colors.white}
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
                          fontFamily: "open-sans-bold",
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
                      >
                        Forgot Password ?
                      </PrimaryText>
                      <PrimaryText
                        isSemiBold
                        onPress={onResetPasswordPress}
                        style={Styles.forgotPassword}
                      >
                        Reset Password
                      </PrimaryText>
                    </View>
                  </View>
                ) : (
                  <View
                    style={{ backgroundColor: GlobalStyle.Colors.Transparent }}
                  >
                    <View style={Styles.gplLogin}>
                      <PrimaryInput
                        // label="Enter GPL User Id"
                        customStyle={Styles.inputStyles1}
                        //   invalid={!formValues.emailAddress.isValid}
                        placeholderTextColor={GlobalStyle.Colors.white}
                        textInputConfig={{
                          placeholder: "Enter User Id",
                          autoCapitalize: "none",
                          autoComplete: "email",
                          autoCorrect: false,
                          keyboardType: "email-address",
                          onChangeText: inputChangedHandler.bind(
                            this,
                            "gplemailAddress"
                          ),
                          value: formValues?.gplemailAddress?.value,
                        }}
                      />
                      <View style={Styles.text}>
                        <PrimaryText
                          isSemiBold
                          isSizeMedium
                          isColor={GlobalStyle.Colors.white}
                        >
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
                        placeholderTextColor={GlobalStyle.Colors.white}
                        textInputConfig={{
                          placeholder: "Enter Password",

                          autoCapitalize: "none",
                          autoComplete: "password",
                          autoCorrect: false,
                          onChangeText: inputChangedHandler.bind(
                            this,
                            "gplpassword"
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
                      <ActivityIndicator
                        size={30}
                        color={GlobalStyle.Colors.white}
                      />
                    )}
                    {!isLogging && (
                      <PrimaryButton
                        title="Login"
                        textColor={GlobalStyle.Colors.black}
                        buttonStyles={Styles.loginButton}
                        textStyles={{
                          color: GlobalStyle.Colors.black,
                          fontFamily: "open-sans-bold",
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
                      >
                        Forgot Password ?
                      </PrimaryText>
                    </View>
                  </View>
                )}
                <PrimaryText
                  isColor={GlobalStyle.Colors.white}
                  isBold
                  isCenter
                  paddingTop={12}
                >
                  44.2.0
                </PrimaryText>
              </View>
            </View>
            <View style={{ paddingBottom: 40, paddingTop: 100 }}>
              <PrimaryText
                isColor={"#E2DFD0"}
                isBold
                isCenter
                paddingBottom={8}
              >
                Feel free to reach out to us.
              </PrimaryText>
              <PrimaryText isColor={"#E2DFD0"} isBold isCenter>
                GPLQualityApp@godrejproperties.com
              </PrimaryText>
            </View>
          </View>
        </ImageBackground>
      </ScrollView>
    </DismissKeyBoard>
  );
}