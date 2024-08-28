import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import PrimaryText from '../../../components/UI/PrimaryText';
import {colors} from '../../../utils/theme';
import {neoFontFamily} from '../../../constants/GlobalStyle';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import {useOtp} from './useOtp';

const Otp = ({navigation, route}) => {
  const [
    phoneNumber,
    otp,
    error,
    isOtpSent,
    timer,
    handleNumber,
    handleSendOtp,
    handleOtp,
    otpError,
    otpView,
    handleValidateOTP,
  ] = useOtp(navigation, route);

  return (
    <SafeView style={styles.root}>
      <Header title={'OTP Screen'} />
      <View style={styles.container}>
        <View>
          <PrimaryText isSemiBold>Email</PrimaryText>
          <View style={styles.phoneInputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter Your Email"
              placeholderTextColor={colors.textGrey}
              value={phoneNumber}
              onChangeText={e => handleNumber(e)}
            />
          </View>
          {error ? (
            <PrimaryText isSemiBold isColor={colors.error}>
              {error}
            </PrimaryText>
          ) : null}
          <TouchableOpacity
            style={[styles.btn, isOtpSent && styles.btnDisabled]}
            onPress={handleSendOtp}
            disabled={isOtpSent}>
            <PrimaryText isSemiBold isWhite>
              {otpView ? 'Resend OTP' : 'Send OTP'}
            </PrimaryText>
          </TouchableOpacity>
          {isOtpSent && (
            <PrimaryText isSemiBold style={styles.timer}>
              Resend OTP in {timer} seconds
            </PrimaryText>
          )}
        </View>

        {otpView && (
          <View>
            <PrimaryText isSemiBold size_10 paddingTop={8}>
              *OTP has been send to your registered mobile number.
            </PrimaryText>
            <PrimaryText isSemiBold paddingTop={8}>
              Enter OTP
            </PrimaryText>
            <View style={styles.phoneInputContainer}>
              <TextInput
                autoCapitalize="false"
                style={styles.input}
                placeholder="Enter OTP"
                placeholderTextColor={colors.textGrey}
                keyboardType="email-address"
                value={otp}
                onChangeText={e => handleOtp(e)}
                maxLength={4}
              />
            </View>
            {otpError && (
              <PrimaryText isSemiBold isColor={colors.error}>
                {otpError}
              </PrimaryText>
            )}
            <TouchableOpacity style={[styles.btn]} onPress={handleValidateOTP}>
              <PrimaryText isSemiBold isWhite>
                Validate OTP
              </PrimaryText>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeView>
  );
};

export default Otp;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingBottom: 20,
  },
  container: {
    padding: 20,
  },
  input: {
    borderWidth: 2,
    borderRadius: 4,
    borderColor: colors.pri,
    paddingLeft: 20,
    paddingVertical: 20,
    marginVertical: 12,
    fontFamily: neoFontFamily.semibold,
    color: colors.black,
    width: '100%',
  },
  phoneInputContainer: {},
  prefix: {
    paddingRight: 8,
    fontSize: 16,
    fontFamily: neoFontFamily.semibold,
  },

  btn: {
    width: '80%',
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    paddingVertical: 8,

    backgroundColor: colors.btn,
    borderRadius: 4,
    marginVertical: 8,
  },
  error: {
    color: 'red',
    marginBottom: 8,
  },
  timer: {
    textAlign: 'center',
    marginTop: 8,
  },
  btnDisabled: {
    opacity: 0.6,
  },
});
