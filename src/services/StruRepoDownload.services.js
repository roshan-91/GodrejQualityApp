import AxiosRequest from '../utils/axios.utils';
import {GetData} from '../store/LocalStorage';
import Enums from './../constants/Enums';

export const downloadStrRepoForGPL = async () => {
  const sessionData = await GetData('session');
  return AxiosRequest({
    url: '/StructuralReport/List',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      pageNumber: 0,
      pageSize: 1000,
      type: 1,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        wirData: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      //   if (response.data.status === false) {
      //     returnData.success = false;
      //     returnData.errorMessage =
      //       'Something Went Wrong (No Data Received From Server)';
      //     return returnData;
      //   }

      returnData.wirData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        wirData: {},
      };
    });
};

export const downloadStrRepoForApproval = async () => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/StructuralReport/List',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      pageNumber: 0,
      pageSize: 1000,
      type: 2,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        wirData: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      //   if (response.data.status === false) {
      //     returnData.success = false;
      //     returnData.errorMessage =
      //       'Something Went Wrong (No Data Received From Server)';
      //     return returnData;
      //   }

      returnData.wirData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        wirData: {},
      };
    });
};

export const downloadStrRepoRejectedForGPL = async () => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/StructuralReport/List',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      pageNumber: 0,
      pageSize: 1000,
      type: 3,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        wirData: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      //   if (response.data.status === false) {
      //     returnData.success = false;
      //     returnData.errorMessage =
      //       'Something Went Wrong (No Data Received From Server)';
      //     return returnData;
      //   }

      returnData.wirData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        wirData: {},
      };
    });
};
