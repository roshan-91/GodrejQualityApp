import axios from 'axios';
import AxiosRequest from '../utils/axios.utils';

export const senMessageApi = async message => {
  try {
    const response = await axios.post(
      'https://ai.godrejproperties.com:8091/sop/chat/message',
      {
        message: message,
        id: 0,
        time: 'sss',
      },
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
