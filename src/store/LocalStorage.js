import AsyncStorage from '@react-native-async-storage/async-storage'
import {getCurrentDateTime} from '../utils/datetime.utils'
import {AsyncStorageKeyName} from '../constants/RouteName'

export const StoreData = async (key, value) => {
  try {
    await RemoveData(key)
    value = JSON.stringify(value)
    await AsyncStorage.setItem(key, value).then(
      data => {
        //console.log('STORE ', key, ' : ', data);
      },
      rejected => {
        console.log('REJECT STORE ', key, ' : ', rejected)
      },
    )
    return true
  } catch (error) {
    console.log(error)
    return false
  }
}

export const GetData = async key => {
  try {
    const jsonValue = await AsyncStorage.getItem(key)

    return jsonValue != null ? JSON.parse(jsonValue) : null
  } catch (error) {
    console.log('ERROR async storage ', key, ' : ', error)
    return false
  }
}

export const RemoveData = async key => {
  console.log(key)
  try {
    await AsyncStorage.removeItem(key)
    console.log('Removed ' + key)
    return true
  } catch (error) {
    console.log(error)
    return false
  }
}
export const clearAsyncStorage = async () => {
  try {
    await AsyncStorage.clear()
    console.log('cleared async storage.')

    return true
  } catch (error) {
    console.log(error)
    return false
  }
}

export const storeErrorLog = async (api, newError) => {
  try {
    let logs = await AsyncStorage.getItem(AsyncStorageKeyName.errorLog)
    logs = logs ? JSON.parse(logs) : []

    logs.push({
      date: getCurrentDateTime(),
      error: newError,
      api: api,
    })

    await AsyncStorage.setItem(
      AsyncStorageKeyName.errorLog,
      JSON.stringify(logs),
    )
    console.log('Error log saved successfully')
  } catch (storageError) {
    console.log('Failed to store error log:', storageError)
  }
}
