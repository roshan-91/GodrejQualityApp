import {useEffect, useState} from 'react'
import {validateOtp, validatePhone} from '../../../utils/validator'
import {Alert} from 'react-native'
import {handleSuccess} from '../../../utils/flashMsg'

export const useOtp = () => {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [otpError, setOtpError] = useState('')
  const [error, setError] = useState('')
  const [isOtpSent, setIsOtpSent] = useState(false)
  const [timer, setTimer] = useState(5)
  const [otpView , setOtpView]= useState(false)

  const handleNumber = phoneNumber => {
    setError(validatePhone(phoneNumber))
    setPhoneNumber(phoneNumber)
  }

  const handleSendOtp = () => {
  
    if (phoneNumber.length == 10 && error == '') {
      setIsOtpSent(true)
      handleSuccess('OTP sent', 'An OTP has been sent to your phone number')
      setOtpView(true)
    } else {
      setError(validatePhone(phoneNumber))
    }
  }

  const handleOtp = (e)=>{
    setOtpError(validateOtp(e))
    setOtp(e)


  }

  const handleValidateOTP = ()=>{
    if (otp.length == 4 && otpError == '') {
     
        handleSuccess('OTP sent', 'An OTP has been sent to your phone number')
     
      } else {
        setOtpError(validateOtp(otp))
      }
  }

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
