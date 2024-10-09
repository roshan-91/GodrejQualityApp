import axios from 'axios'
import Environment from './../constants/Environment'
import {GetData} from './../store/LocalStorage'
import {handleError} from './flashMsg'
import {Alert} from 'react-native'
import * as AsyncStorage from '../store/LocalStorage'
import {AsyncStorageKeyName} from '../constants/RouteName'

const opProgress = progressEvent => {
  console.log('REST API Progress : ', progressEvent)
}

const client = axios.create({
  baseURL: Environment.Backend_URL,
  // onUploadProgress: opProgress,
})

const AxiosRequest = async ({...options}) => {
  const onSuccess = response => {
    return response
  }

  const onError = async error => {
    if (error.response) {
      handleError(
        'Error',
        error.response.data.message || 'Something went wrong',
      )
      await AsyncStorage.storeErrorLog(
        options.url,
        error.response.data.message || 'Something went wrong',
      )

      console.log('ERROR at axios: ', JSON.stringify(error.response.data))
    } else if (error.request) {
      handleError('Error', 'No response received from server')

      await AsyncStorage.storeErrorLog(options.url, 'No internet Connection')
      // console.log(
      //   'ERROR at axios: No response received',
      //   JSON.stringify(error.request),
      // )
    } else {
      // Something happened in setting up the request that triggered an Error
      handleError('Error', error.message)
      await AsyncStorage.storeErrorLog(options.url, error.message)
      console.log('ERROR at axios: ', error.message)
    }
    throw error
  }

  return client(options).then(onSuccess).catch(onError)
}

export default AxiosRequest
