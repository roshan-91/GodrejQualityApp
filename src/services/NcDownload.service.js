import AxiosRequest from '../utils/axios.utils';
import { GetData } from './../store/LocalStorage';
import Enums from './../constants/Enums';

export const downloadHistoricalNCData = async (ncId) => {
    const sessionData = await GetData('session');

    return AxiosRequest({
        url: '/NC/LogList',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 1000,
            userId: sessionData.UserId,
            activityId: ncId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                ncData: {},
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

            returnData.ncData = response.data.data;

            return returnData;
        })
        .catch((error) => {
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
                ncData: {},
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

            returnData.ncData = response.data.data;
          
            return returnData;
        })
        .catch((error) => {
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
        headers: { 'Content-Type': 'application/json' },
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
                errorMessage: '',
                ncData: {},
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

            returnData.ncData = response.data.data;
        

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                ncData: {},
            };
        });
};

export const downloadNCDetailsForQAApproval = async () => {
    const sessionData = await GetData('session');
    console.log("Calling .. downloadNCDetailsForQAApproval");
    return AxiosRequest({
        url: '/NC/List',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 100, //1000
            type: 8,
            userId: sessionData.UserId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                ncData: {},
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

            returnData.ncData = response.data.data;

            return returnData;
        })
        .catch((error) => {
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
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 1000,
            type: 5,
            userId: sessionData.UserId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                ncData: {},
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

            returnData.ncData = response.data.data;

            return returnData;
        })
        .catch((error) => {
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
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 1000,
            type: 2,
            userId: sessionData.UserId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                ncData: {},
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

            returnData.ncData = response.data.data;

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                ncData: {},
            };
        });
};

export const downloadNcForComply = async (ncId) => {
    const sessionData = await GetData('session');
    return AxiosRequest({
        url: '/NC/GetComplyList',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 100,
            activityId: +ncId,
            userId: sessionData.UserId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                ncData: {},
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

            returnData.ncData = response.data.data;
            //console.log('NC Data: ', response.data);
            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                ncData: {},
            };
        });
};