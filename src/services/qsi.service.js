import AxiosRequest from '../utils/axios.utils';

import {GetData} from '../store/LocalStorage';

export const downloadQSI = async (month, year, projectId) => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/Dashboard/QSIReport',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      Year: year,
      Month: month,
      ProjectId: projectId,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        Message: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.Message =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        returnData.success = false;
        returnData.Message =
          'Something Went Wrong (No Data Received From Server)';
        return returnData;
      }

      returnData.data = response.data.data;
      returnData.Message = response.data.message;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        Message: error.message,
        data: {},
      };
    });
};
