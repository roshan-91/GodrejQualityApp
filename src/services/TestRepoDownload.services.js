import {GetData} from '../store/LocalStorage';
import AxiosRequest from '../utils/axios.utils';
import {LoadTestRepoMaterial} from './Suggestion.service';

export const downloadMaterialList = async () => {
  return AxiosRequest({
    url: '/TestRepository/Materail',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        list: {},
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

      const convertData = data => {
        return data.map(item => ({
          id: item.id,
          title: item.material,
        }));
      };

      returnData.list = convertData(response.data.data);

      LoadTestRepoMaterial(returnData.list);

      // return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        list: {},
      };
    });
};

export const downloadGPLPendingTestRepo = async () => {
  const sessionData = await GetData('session');
  return AxiosRequest({
    url: '/TestRepository/test-status',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      Status: 1,
      UserId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        testRepoData: {},
      };

      if (response.status !== 200) {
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

      returnData.testRepoData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        testRepoData: {},
      };
    });
};

export const downloadContractorRejectesTestRepo = async () => {
  const sessionData = await GetData('session');
  return AxiosRequest({
    url: '/TestRepository/test-status',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      Status: 2,
      UserId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        testRepoData: {},
      };

      if (response.status !== 200) {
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

      returnData.testRepoData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        testRepoData: {},
      };
    });
};

export const downloadTestRepoHistory = async id => {
  const sessionData = await GetData('session');
  console.log(id);
  return AxiosRequest({
    url: '/TestRepository/test-repo-history',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      TestRepoId: id,
      UserId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        testRepoData: {},
      };

      if (response.status !== 200) {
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

      returnData.testRepoData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        testRepoData: {},
      };
    });
};

export const downloadOnlineHistory = async () => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/TestRepository/test-repo-User-history',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      UserId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        testRepoData: {},
      };

      if (response.status !== 200) {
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

      returnData.testRepoData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        testRepoData: {},
      };
    });
};
