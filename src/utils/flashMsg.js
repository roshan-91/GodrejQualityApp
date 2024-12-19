import Toast from 'react-native-toast-message';

export const handleError = (title, message) => {

  Toast.show({
    type: 'error',
    text1: title,
    text2: message || '',
    duration: 3000,
  });
};

export const handleSuccess = (title, message) => {

  Toast.show({
    type: 'success',
    text1: title,
    text2: message || '',
    duration: 3000,
  });
};
