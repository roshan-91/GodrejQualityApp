import AxiosRequest from '../utils/axios.utils';
import * as DateTimeHelper from '../utils/datetime.utils';
import { GetData } from '../store/LocalStorage';
import Enums from './../constants/Enums';

export const downloadPastSnagDetailsForDisplay = async () => {
    const sessionData = await GetData('session');
    let _type = 4;
    if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
        _type = 5;
    }
    return AxiosRequest({
        url: '/Snag/List',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
                errorMessage: '',
                snagData: {},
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

            returnData.snagData = response.data.data;

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                snagData: {},
            };
        });
};

export const downloadHistoricalSnagData = async (activityId) => {
    const sessionData = await GetData('session');
    return AxiosRequest({
        url: '/Snag/LogList',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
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
                errorMessage: '',
                snagData: {},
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

            returnData.snagData = response.data.data[0].lstchlog;            

            //console.log("Snag History : ");
            //console.log(returnData.snagData);

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                snagData: {},
            };
        });
};

export const downloadSnaggingDetailsForContractor = async ( startDate , endDate) => {
  
  

    const sessionData = await GetData('session');
    return AxiosRequest({
        url: '/Snag/List',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 500,
            type: 1,
            userId: sessionData.UserId,
            
            
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                snaggingData: {},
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

            returnData.snaggingData = response.data.data;
      

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                snaggingData: {},
            };
        });
};

export const downloadSnaggingDetailsForPMC = async (startDate, endDate) => {
    
    
    const sessionData = await GetData('session');
    return AxiosRequest({
        url: '/Snag/List',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 1000,
            type: 2,
            userId: sessionData.UserId,
            fromDate:startDate,
            endDate:endDate,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                snaggingData: {},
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

            returnData.snaggingData = response.data.data;
       
            return returnData;

        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                snaggingData: {},
            };
        });
};

export const downloadRejectedSnaggingForContractor = async () => {
    const sessionData = await GetData('session');
    return AxiosRequest({
        url: '/Snag/List',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 500,
            type: 3,
            userId: sessionData.UserId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                snaggingData: {},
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

            returnData.snaggingData = response.data.data;

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                snaggingData: {},
            };
        });
};
