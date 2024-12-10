import axios from 'axios';
import Environment from './../constants/Environment';
import {GetData} from './../store/LocalStorage';
import {handleError} from './flashMsg';
import {Alert} from 'react-native';
import * as AsyncStorage from '../store/LocalStorage';
import {AsyncStorageKeyName} from '../constants/RouteName';

const opProgress = progressEvent => {
  console.log('REST API Progress : ', progressEvent);
};

// Create axios client with a timeout of 30 seconds
const client = axios.create({
  baseURL: Environment.Backend_URL,
  timeout: 30000, 
  
});

const AxiosRequest = async ({...options}) => {
  const onSuccess = response => {
    return response;
  };

  const onError = async error => {
    if (error.code === 'ECONNABORTED') {
      // Handle timeout error
      handleError('Error', 'Request timed out. Please try again.');
      await AsyncStorage.storeErrorLog(options.url, 'Request timed out');
    } else if (error.response) {
      handleError(
        'Error',
        error.response.data.message || 'Something went wrong',
      );
      await AsyncStorage.storeErrorLog(
        options.url,
        error.response.data.message || 'Something went wrong',
      );

      console.log('ERROR at axios: ', JSON.stringify(error.response.data));
    } else if (error.request) {
      handleError('Error', 'No response received from server');
      await AsyncStorage.storeErrorLog(options.url, 'No internet Connection');
    } else {
      handleError('Error', error.message);
      await AsyncStorage.storeErrorLog(options.url, error.message);
      console.log('ERROR at axios: ', error.message);
    }
    throw error;
  };

  return client(options).then(onSuccess).catch(onError);
};

export default AxiosRequest;
