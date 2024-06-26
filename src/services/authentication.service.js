import { handleError, handleSuccess } from '../utils/flashMsg'
import AxiosRequest from './../utils/axios.utils'
import * as DateHelper from './../utils/datetime.utils'

export const Login = async (emailAddress, password) => {
  return AxiosRequest({
    url: '/Login/Authenticate',
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    data: {
      emailId: emailAddress,
      password: password
    }
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        userData: {}
      }

      if (response?.status !== 200) {
        returnData.success = false
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)'
        return returnData
      }

      if (response?.data?.status === false) {
        returnData.success = false
        returnData.errorMessage =
          'Please Check Your Email Address And Password.'
        return returnData
      }

      returnData.userData = {
        UserName: `${response.data.data.firstName} ${response.data.data.lastName}`,
        EmailId: response.data.data.emailId,
        AccessToken: response.data.data.token,
        UserId: response.data.data.employeeId,
        UserCategory: response.data.data.typeOfEmp,
        LastLogOn: DateHelper.ConvertToUserFormatWithTime(
          response.data.data.lastLoginOn
        ),
        UserRole: response.data.data.roleId
      }

      return returnData
    })
    .catch(error => {
      console.log('ERROR : ', error)
      return {
        success: false,
        errorMessage: error.message || error,
        userData: {}
      }
    })
}

export const GPLLogin = async (emailAddress, password) => {
  let email = emailAddress + '@godrejproperties.com'
  console.log(email, password)

  return AxiosRequest({
    url: `/Login/GPLMobileSsoLogin?emailId=${email}&password=${password}`,
    method: 'GET',
  
   
  })
    .then(response => {
      console.log(response.data)
    
      
      
      const returnData = {
        success: true,
        errorMessage: '',
        userData: {}
      }

      if(response.data.data==null){
        return {
          success: false,
          errorMessage: response.data.message,
          userData: {}
        }
      }

      // if (response?.status !== 200) {
      //   returnData.success = false
      //   returnData.errorMessage =
      //     'Something Went Wrong (Unable To Communicate With Server)'
      //   return returnData
      // }

      // if (response?.data?.status === false) {
      //   returnData.success = false
      //   returnData.errorMessage =
      //     'Please Check Your Email Address And Password.'
      //   return returnData
      // }


  
     

      returnData.userData = {
        UserName: `${response.data.data.firstName} ${response.data.data.lastName}`,
        EmailId: response.data.data.emailId,
        AccessToken: response.data.data.token,
        UserId: response.data.data.employeeId,
        UserCategory: response.data.data.typeOfEmp,
        LastLogOn: DateHelper.ConvertToUserFormatWithTime(
          response.data.data.lastLoginOn
        ),
        UserRole: response.data.data.roleId
      }

      return returnData
    })
    .catch(error => {
      console.log('ERROR : ', error)
      return {
        success: false,
        errorMessage: error.message || error,
        userData: {}
      }
    })
}
