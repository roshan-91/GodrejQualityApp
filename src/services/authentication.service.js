import { handleError, handleSuccess } from "../utils/flashMsg";
import AxiosRequest from "./../utils/axios.utils";
import * as DateHelper from "./../utils/datetime.utils";

export const Login = async (emailAddress, password) => {

  return AxiosRequest({
    url: "/Login/Authenticate",
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    data: {
      emailId: emailAddress,
      password: password,
    },
    // validateStatus: (status) => {
    //     console.log('status : ' + status);
    //     return true; // I'm always returning true, you may want to do it depending on the status received
    // },
  })
    .then((response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        userData: {},
      };

      //console.log('RESPONSE' + JSON.stringify(response));

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          "Something Went Wrong (Unable To Communicate With Server)";
        return returnData;
      }
      if (response.data.status === false) {
        returnData.success = false;
        returnData.errorMessage =
          "Please Check Your Email Address And Password.";
        return returnData;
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
        UserRole: response.data.data.roleId,
      };

      return returnData;
    })
    .catch((error) => {
      //console.log(JSON.stringify(error));
      console.log("ERROR : " + error);
      return {
        success: false,
        errorMessage: error, //'ERROR INFO : ' + JSON.stringify(error), //error.message,
        userData: {},
      };
    });
};

export const GplLogin = async (emailAddress, password) => {
  let email = `${emailAddress}@godrejproperties.com`;


  const response = await fetch(
    `https://d4u.godrejproperties.com/walkinform/gilacUserLogin?emailid=${email}&password=${password}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
 

  const data = await response.json();
  console.log("dataa=================", data)
  if (data.isvalid) {
    return true;
  } else {
     
    handleError("Error", "Check your Id and password");
    return false
  }

 
 
};
