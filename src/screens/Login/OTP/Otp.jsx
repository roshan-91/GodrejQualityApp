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

const Otp = () => {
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
    handleValidateOTP
  ] = useOtp();

  return (
    <SafeView style={styles.root}>
      <Header title={'OTP Screen'} />
      <View style={styles.container}>
        <View>
        <PrimaryText isSemiBold>Mobile No.</PrimaryText>
        <View style={styles.phoneInputContainer}>
          <Text style={styles.prefix}>+91</Text>
          <TextInput
            style={styles.input}
            placeholderTextColor={colors.textGrey}
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={e => handleNumber(e)}
            maxLength={10}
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
            Send OTP
          </PrimaryText>
        </TouchableOpacity>
        {isOtpSent && (
          <Text style={styles.timer}>Resend OTP in {timer} seconds</Text>
        )}
        </View>

        {otpView && <View>
        <PrimaryText isSemiBold>Enter OTP</PrimaryText>
        <View style={styles.phoneInputContainer}>
      
          <TextInput
            style={styles.input}
            placeholder='Enter OTP'
            placeholderTextColor={colors.textGrey}
            keyboardType="phone-pad"
            value={otp}
            onChangeText={e => handleOtp(e)}
            maxLength={4}
          />
        </View>
        {otpError && (
          <PrimaryText isSemiBold isColor={colors.error}>
            {otpError}
          </PrimaryText>
        ) }
        <TouchableOpacity
          style={[styles.btn]}
          onPress={handleValidateOTP}
          disabled={isOtpSent}>
          <PrimaryText isSemiBold isWhite>
          validate OTP
          </PrimaryText>
        </TouchableOpacity>
       
       
        </View>}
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
    marginVertical: 8,
    fontFamily: neoFontFamily.semibold,
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 4,
    borderColor: colors.pri,
    paddingLeft: 20,
    marginVertical: 8,
  },
  prefix: {
    paddingRight: 8,
    fontSize: 16,
    fontFamily: neoFontFamily.semibold,
  },
  input: {
    flex: 1,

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
