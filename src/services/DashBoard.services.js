import Enums from '../constants/Enums';
import {GetData} from '../store/LocalStorage';
import AxiosRequest from '../utils/axios.utils';
import * as AsyncStorage from '../store/LocalStorage';
import {AsyncStorageKeyName} from '../constants/RouteName';

export const DashboardPendingTask = async () => {
  const sessionData = await GetData('session');
  let type = 1;
  if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    type = 2;
  }

  return AxiosRequest({
    url: '/Dashboard/PendingTasks',
    method: 'GET',
    params: {userId: sessionData.UserId, type: type},
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: [],
      };

      if (response.status !== 200) {
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        returnData.success = false;
        returnData.errorMessage = response.data.message;
        return returnData;
      }

      returnData.data = response.data.data;
      const dashBoardData = {
        wirPending: returnData?.data?.wirCount,
        ncPending: returnData?.data?.ncCount,
        qhourPending: returnData?.data?.qhourCount,
        snagPending: returnData?.data?.snagCount,
      };

      await AsyncStorage.StoreData(AsyncStorageKeyName.pending, dashBoardData);
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
      };
    });
};

export const DashboardRejectedTask = async () => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/Dashboard/RejectedTasks',
    method: 'GET',
    params: {userId: sessionData.UserId, type: 1},
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: [],
      };

      if (response.status !== 200) {
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        returnData.success = false;
        returnData.errorMessage = response.data.message;
        return returnData;
      }

      returnData.data = response.data.data;
      const dashBoardRejectedData = {
        wirReject: returnData?.data?.wirCount,
        ncReject: returnData?.data?.nc,
        qhourReject: returnData?.data?.qhourCount,
        snagReject: returnData?.data?.snagCount,
      };

      await AsyncStorage.StoreData(
        AsyncStorageKeyName.rejected,
        dashBoardRejectedData,
      );
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
      };
    });
};

export const downloadPMqhourVisitStatus = async data => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/PMCheck/PMCHourVisitData?',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      fromDate: data.fromDate,
      toDate: data.toDate,
      RegionId: data.RegionId,
      ProjectId: data.ProjectId,
      ActivityId: data.ActivityId,
      userId: sessionData.UserId,
      // userId: 28076,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (No Data Received From Server)';
        return returnData;
      }

      returnData.data = response.data.data;
      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        data: {},
      };
    });
};

export const downloadPMqhourProjectViseDefects = async data => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/PMCheck/PMCProjectData',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      fromDate: data.fromDate,
      toDate: data.toDate,
      RegionId: data.RegionId,
      ProjectId: data.ProjectId,
      ActivityId: data.ActivityId,
      userId: sessionData.UserId,
      // userId: 28076,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (No Data Received From Server)';
        return returnData;
      }

      returnData.data = response.data.data;
      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        data: {},
      };
    });
};
