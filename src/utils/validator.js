export const validateEmail = value => {
  let reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!reg.test(value)) {
    return value ? 'Invalid email' : 'Please enter your email'
  } else if (value.includes('godrejproperties.com')) {
    return 'Email cannot contain "godrejproperties.com"'
  } else {
    return null
  }
}

export const validateOTPEmail = value => {
  let reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!reg.test(value)) {
    return value ? 'Invalid email' : 'Please enter your email'
  } else {
    return ''
  }
}

export const validatePhone = value => {
  const reg = /^[0-9]{10}$/

  if (!reg.test(value)) {
    return value ? 'Invalid phone number' : 'Please enter your phone number'
  } else {
    return ''
  }
}
export const validateOtp = (value) => {
  const reg = /^[0-9]{4}$/;

  if (!reg.test(value)) {
    return value ? "Invalid OTP" : "Please enter your OTP";
  } else {
    return ''; 
  }
};

export const validateGplEmail = value => {
  if (value == '' || value?.length === 0) {
    return 'Please enter email'
  } else if (value.length < 3 || value.includes('@')) {
    return 'Invalid email'
  } else {
    return null
  }
}

export const validatePassword = value => {
  if (value?.length >= 4) {
    return null // Password meets the length requirement
  } else {
    return value
      ? 'Password must be at least 4 characters long'
      : 'Please enter your Password'
  }
}

export const validateString = value => {
  if (value == null || value == undefined || value == '') {
    return false
  } else {
    return true
  }
}
