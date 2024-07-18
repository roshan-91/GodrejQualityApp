import {useEffect, useState} from 'react'
import {validateOTPEmail, validateOtp, validatePhone} from '../../../utils/validator'
import {Alert} from 'react-native'
import {handleError, handleSuccess} from '../../../utils/flashMsg'
import * as AuthenticateServices from '../../../services/authentication.service'
import { useDispatch, useSelector } from 'react-redux'
import * as LocalStorage from '../../../store/LocalStorage'
import { sessionActions } from "../../../store/session.store";
import { StackActions } from "@react-navigation/native";
import { RouteName } from '../../../constants/RouteName'


export const useOtp = (navigation , route) => {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [otpError, setOtpError] = useState('')
  const [error, setError] = useState('')
  const [isOtpSent, setIsOtpSent] = useState(false)
  const [timer, setTimer] = useState(60)
  const [otpView , setOtpView]= useState(false)
  const SessionData = useSelector((state) => state.Session);
  const dispatch = useDispatch()


  const handleNumber = phoneNumber => {
    setError(validateOTPEmail(phoneNumber))
    setPhoneNumber(phoneNumber)
  }

  const handleSendOtp = async () => {
  
    if (phoneNumber.length <= 2) {
      return setError(validateOTPEmail(phoneNumber));    }
  
    try {
      const response = await AuthenticateServices.OTPRequest(phoneNumber);
      const { status, message } = response;


  
      if (status === 200) {
        setIsOtpSent(true);
        handleSuccess('OTP sent', 'An OTP has been sent to your phone number');
        setOtpView(true);
      } else {
        handleError('Error', message);
      }
    } catch (error) {
      handleError('Error', 'An error occurred while sending OTP. Please try again.');
      console.error(error);
    }
  };
  

  const handleOtp = (e)=>{
    setOtpError(validateOtp(e))
    setOtp(e)


  }

  const handleValidateOTP = async () => {
    // Validate OTP length and error
    if (otp.length !== 4 || otpError !== '') {
      return setOtpError(validateOtp(otp));
    }
  
    try {
      const loginResponse = await AuthenticateServices.validateOTP(phoneNumber, otp);
      const { success, errorMessage, userData } = loginResponse;
  
      if (!success) {
        return handleError('Login Failed', errorMessage);
      }
  
      console.log('user data', userData);
  
      let sessionData = {
        EmailAddress: userData.EmailId,
        UserName: userData.UserName,
        Category: userData.UserCategory === 3 ? 2 : userData.UserCategory,
        AccessToken: userData.AccessToken,
        UserId: userData.UserId,
        LastLogOn: userData.LastLogOn,
        UserRole: userData.UserRole,
      };
  
      dispatch(sessionActions.Login(sessionData));
  
      await LocalStorage.StoreData('session', {
        ...sessionData,
        IsLoggedIn: true,
      });
  
      navigation.dispatch(StackActions.replace(RouteName.App));
    } catch (error) {
      handleError('Error', 'An error occurred while validating OTP. Please try again.');
      console.error(error);
    }
  };
  

  useEffect(() => {
    let interval = null
    if (isOtpSent && timer > 0) {
      interval = setInterval(() => {
        setTimer(prevTimer => prevTimer - 1)
      }, 1000)
    } else if (timer === 0) {
      setIsOtpSent(false)
      setTimer(5)
    }
    return () => clearInterval(interval)
  }, [isOtpSent, timer])
  return [
    phoneNumber,
    otp,
    error,
    isOtpSent,
    timer,
    handleNumber,
    handleSendOtp,
    handleOtp,
    otpError
    ,otpView , 
    handleValidateOTP
    

  ]
}
