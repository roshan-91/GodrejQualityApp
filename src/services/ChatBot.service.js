import axios from 'axios';
import AxiosRequest from '../utils/axios.utils';
import {GetData} from '../store/LocalStorage';

export const senMessageApi = async message => {
  const sessionData = await GetData('session');
  function getCurrentTime() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const day = String(now.getDate()).padStart(2, '0');

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const milliseconds = String(now.getMilliseconds()).padStart(3, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
  }
  const data = {
    message: message,
    id: 0,
    time: getCurrentTime(),
    userName: sessionData.UserName,
    userEmail: sessionData.EmailAddress,
    source: 'Qulaity App',
  };

  try {
    const response = await axios.post(
      'https://ai.godrejproperties.com:8091/sop/chat/message',
      data,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
    const returnData = {
      success: true,
      errorMessage: '',
      data: '',
    };
    if (response.status !== 200) {
      returnData.success = false;
      returnData.errorMessage =
        'Something Went Wrong (Unable To Communicate With Server)';
      return returnData;
    }

    returnData.data = response.data;
    return returnData;
  } catch (error) {
    console.error('Error sending message:', error.message);
  }
};
