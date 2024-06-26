import Toast from 'react-native-toast-message'

export const handleError = (title, message) => {
  if (message) {
    Toast.show({
      type: 'error',

      text2: message,
      duration: 3000,
      text1: title,
     
     
    });
  } else {
    Toast.show({
      type: 'error',
      text2: "",
      duration: 3000,
      text1: title, 
      
    });
  }
};

export const handleSuccess = (title, message) => {
  if (message) {
    Toast.show({
      text2: message,
      duration: 3000,
      text1: title,
      
    });
  } else {
    Toast.show({
      text2: "",
      duration: 3000,
      text1: title,
     
    });
  }
};
