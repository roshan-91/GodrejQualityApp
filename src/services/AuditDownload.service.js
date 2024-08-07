import AxiosRequest from "../utils/axios.utils";
import { GetData } from "../store/LocalStorage";
import Enums from "./../constants/Enums";

export const downloadPastAuditDetailsForDisplay = async () => {
  const sessionData = await GetData("session");
  let _type = 4;
  if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR ) {
    _type = 5;
  }
  return AxiosRequest({
    url: "/AuditQT/List",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: {
      pageNumber: 0,
      pageSize: 100,
      type: _type,
      userId: sessionData.UserId,
      role:sessionData?.UserRole
    },
  })
    .then((response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        auditData: {},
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

      returnData.auditData = response.data.data;

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        auditData: {},
      };
    });
};

export const downloadHistoricalAuditData = async (activityId) => {
  const sessionData = await GetData("session");
  return AxiosRequest({
    url: "/AuditQT/LogList",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: {
      pageNumber: 0,
      pageSize: 1000,
      userId: sessionData.UserId,
      activityId: activityId,
    },
  })
    .then((response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        auditData: {},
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

      returnData.auditData = response.data.data[0].lstchlLog;

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        auditData: {},
      };
    });
};

export const downloadAuditDetailsForContractor = async () => {

  const sessionData = await GetData("session");


  return AxiosRequest({
    url: "/AuditQT/List",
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
        auditData: {},
      };
      console.log('trsdas', response)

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

      returnData.auditData = response.data.data;
     

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        wirData: {},
      };
    });
};

export const downloadAuditDetailsForPMC = async () => {
  
  const sessionData = await GetData("session");
  let _type = 2;
  if (sessionData.Category === Enums.USER_TYPE.AuditTeam ) {
    _type = 7;
  }
  
  return AxiosRequest({
    url: "/AuditQT/List",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: {
      pageNumber: 0,
      pageSize: 1000,
      type: _type,
      userId: sessionData.UserId,
    },
  })
    .then((response) => {
      const returnData = {
        success: true,
        errorMessage: "",
        auditData: {},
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

      returnData.auditData = response.data.data;

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        wirData: {},
      };
    });
};

// audit planner

export const downloadAuditPlannerListDataForPMC = async () => {

  const sessionData = await GetData("session");

  return AxiosRequest({
    url: `/AuditQT/AuditPlannerList?userId=${
      sessionData.UserId
    }&pageNumber=${0}&pageSize=${100}`,
    method: "GET",
    headers: { "Content-Type": "application/json" },
  })
    .then((response) => {
     
      const returnData = {
        success: true,
        errorMessage: "",
        auditData: {},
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
      let data = response.data.data
      if(response.data.data == null || response.data.data == undefined){
        data = []
      }

      returnData.auditData = data;

  

      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        auditData: {},
      };
    });
};

export const downloadRejectedAuditForContractor = async () => {
  const sessionData = await GetData("session");
  
  return AxiosRequest({
    url: "/AuditQT/List",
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
        auditData: {},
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

      returnData.auditData = response.data.data;
      return returnData;
    })
    .catch((error) => {
      return {
        success: false,
        errorMessage: error.message,
        wirData: {},
      };
    });
};
