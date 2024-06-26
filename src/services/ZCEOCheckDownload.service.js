import AxiosRequest from '../utils/axios.utils';
import { GetData } from '../store/LocalStorage';
import Enums from '../constants/Enums';

export const downloadPastZCEOCheckDetailsForDisplay = async () => {
    const sessionData = await GetData('session');
    let _type = 4;
    if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
        _type = 5;
    }

    return AxiosRequest({
        url: '/ZCEOCheck/List',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 100,
            type: _type,
            userId: sessionData.UserId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                zceocheckData: {},
            };

            if (response.status !== 200) {
                //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                return returnData;
            }
            if (response.data.status === false) {
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (No Data Received From Server)';
                return returnData;
            }

            returnData.zceocheckData = response.data.data;

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                zceocheckData: {},
            };
        });
};
