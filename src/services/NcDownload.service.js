import AxiosRequest from '../utils/axios.utils';
import {GetData} from './../store/LocalStorage';
import Enums from './../constants/Enums';

export const downloadHistoricalNCData = async ncId => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/NC/LogList',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {
      pageNumber: 0,
      pageSize: 1000,
      userId: sessionData.UserId,
      activityId: ncId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadPastNCDetailsForDisplay = async () => {
  const sessionData = await GetData('session');
  let _type = 7;
  if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
    _type = 5;
  }
  return AxiosRequest({
    url: '/NC/List',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {
      pageNumber: 0,
      pageSize: 100,
      type: _type,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadNCDetailsForContractor = async () => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/NC/List',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {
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
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadNCDetailsForQAApproval = async () => {
  const sessionData = await GetData('session');
  console.log('Calling .. downloadNCDetailsForQAApproval');
  return AxiosRequest({
    url: '/NC/List',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {
      pageNumber: 0,
      pageSize: 100, //1000
      type: 8,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadRejectedNCForContractor = async () => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/NC/List',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {
      pageNumber: 0,
      pageSize: 1000,
      type: 5,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadNCDetailsForPMC = async () => {
  const sessionData = await GetData('session');
  return AxiosRequest({
    url: '/NC/List',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {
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
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadNcForComply = async ncId => {
  const sessionData = await GetData('session');
  return AxiosRequest({
    url: '/NC/GetComplyList',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {
      pageNumber: 0,
      pageSize: 100,
      activityId: +ncId,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        ncData: {},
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

      returnData.ncData = response.data.data;
      //console.log('NC Data: ', response.data);
      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};
export const downloadNcStatus = async ncId => {
  const sessionData = await GetData('session');
  return AxiosRequest({
    url: '/NC/NcDetailStatus',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      NcId: ncId,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        ncData: {},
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

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};

export const downloadRegionData = async () => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/Region/GetRegionByUserId',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      userId: sessionData.UserId,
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
      let temp = [];
      response.data.data.forEach(element => {
        temp.push({
          id: element.regionID,
          title: element.regionName.trim(),
        });
      });
      returnData.data = temp;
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

export const downloadProjectData = async regionId => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/Project/GetProjectByRegionId',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      userId: sessionData.UserId,
      regionId: regionId,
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
      let temp = [];
      response.data.data.forEach(element => {
        temp.push({
          id: element.projectID,
          title: element.projectName.trim(),
        });
      });
      returnData.data = temp;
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

export const downloadTop10Nc = async data => {
  const sessionData = await GetData('session');
  console.log(data);

  return AxiosRequest({
    url: '/NC/NCTopCheckPointData',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      fromDate: data.fromDate,
      toDate: data.toDate,
      RegionId: data.RegionId,
      ProjectId: data.ProjectId,
      ActivityId: data.ActivityId,
      // userId: sessionData.UserId,
      userId: 28076,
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
