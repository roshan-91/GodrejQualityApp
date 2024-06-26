import AxiosRequest from "../utils/axios.utils";
import { GetData } from "../store/LocalStorage";
import Enums from "../constants/Enums";

export const getSingleContractorDetails = async () => {
  const sessionData = await GetData("session");
  return AxiosRequest({
    url: `/Employee/Get?EmployeeId=${sessionData.UserId}`,
    method: "GET",
    headers: { "Content-Type": "application/json" },
  })
    .then((response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        employeeData: {},
      };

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
          "Something Went Wrong (No Data Received From Server)";
        return returnData;
      }

      returnData.employeeData = response.data.data;

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        employeeData: {},
      };
    });
};
