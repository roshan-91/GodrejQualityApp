import AxiosRequest from "../utils/axios.utils";
import { GetData } from "../store/LocalStorage";
import Enums from "../constants/Enums";
import { Alert } from "react-native";

export const downloadHistoricalPMCheckFailData = async (pmcheckFailID) => {
  const sessionData = await GetData("session");
  console.log(pmcheckFailID)

  return AxiosRequest({
    url: "/PMCheck/FailedHistoryList/?ResponceId=" + pmcheckFailID,
    method: "GET",
    headers: { "Content-Type": "application/json" },
    // data: {
    //     pageNumber: 0,
    //     pageSize: 1000,
    //     userId: sessionData.UserId,
    //     activityId: pmcheckFailID,
    // },
  })
    .then((response) => {

      const returnData = {
        success: true,
        errorMessage: "",
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadPMCheckFailedDetailsForContractor = async () => {
 
  
  const sessionData = await GetData("session");

  return AxiosRequest({
    url: "/PMCheck/FailedList",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: {
      pageNumber: 0,
      pageSize: 1000,
      type: 1,
      userId: sessionData.UserId,
    },
  })
    .then((response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadRejectedPMCheckFailedForContractor = async () => {
  const sessionData = await GetData("session");

  return AxiosRequest({
    url: "/PMCheck/FailedList",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: {
      pageNumber: 0,
      pageSize: 1000,
      type: 3,
      userId: sessionData.UserId,
    },
  })
    .then((response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadPMCheckFailedDetailsForPMC = async () => {
  const sessionData = await GetData("session");
  return AxiosRequest({
    url: "/PMCheck/FailedList",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: {
      pageNumber: 0,
      pageSize: 1000,
      type: 2,
      userId: sessionData.UserId,
    },
  })
    .then((response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};
