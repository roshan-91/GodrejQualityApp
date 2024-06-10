import AxiosRequest from '../utils/axios.utils';
import { GetData } from '../store/LocalStorage';
import Enums from './../constants/Enums';

export const downloadHistoricalWIRData = async (wirId) => {
    const sessionData = await GetData('session');
    console.log("Calling : /WIR/LogList");
    return AxiosRequest({
        url: '/WIR/LogList',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 1000,
            userId: sessionData.UserId,
            activityId: wirId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                wirData: {},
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

            returnData.wirData = response.data.data[0].lstchlog;

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                wirData: {},
            };
        });
};

export const downloadWIRDetailsForQAApproval = async () => {
    console.log('For QT Users : downloadWIRDetailsForQAApproval()');
    const sessionData = await GetData('session');
    return AxiosRequest({
        url: '/WIR/List',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 100,
            type: 7,
            userId: sessionData.UserId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                wirData: {},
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

            returnData.wirData = response.data.data;

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                wirData: {},
            };
        });
};

export const downloadWIRDetailsForPMC = async () => {

    const sessionData = await GetData('session');
    return AxiosRequest({
        url: '/WIR/List',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 1000,
            type: 1,
            userId: sessionData.UserId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                wirData: {},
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

            returnData.wirData = response.data.data;
           

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                wirData: {},
            };
        });
};

export const downloadPastWIRDetailsForDisplay = async () => {
    const sessionData = await GetData('session');
    let _type = 5;
    if (sessionData.Category === Enums.USER_TYPE.CONTRACTOR) {
        _type = 4;
    }

   
    return AxiosRequest({
        url: '/WIR/List',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: {
            pageNumber: 0,
            pageSize: 50,
            type: _type,
            userId: sessionData.UserId,
        },
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                wirData: {},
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
           

            returnData.wirData = response.data.data;
            
       
           

            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                wirData: {},
            };
        });
};

export const downloadRejectedWIRForContractor = async () => {
    const sessionData = await GetData('session');
    console.log('WIR Rejected Download Started');
    return AxiosRequest({
        url: '/WIR/List',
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
                wirData: {},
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

            returnData.wirData = response.data.data;
            return returnData;
        })
        .catch((error) => {
            return {
                success: false,
                errorMessage: error.message,
                wirData: {},
            };
        });
};