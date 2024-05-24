import Toast from 'react-native-toast-message'

export const handleError = (title, message) => {
  if (message) {
    Toast.show({
      type: 'error',

      description: message,
      duration: 3000,
      message: title,
     
     
    });
  } else {
    Toast.show({
      type: 'error',
      description: "",
      duration: 3000,
      message: title, 
      
    });
  }
};

export const handleSuccess = (title, message) => {
  if (message) {
    Toast.show({
      description: message,
      duration: 3000,
      message: title,
      
    });
  } else {
    Toast.show({
      description: "",
      duration: 3000,
      message: title,
     
    });
  }
};
