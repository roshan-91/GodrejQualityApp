import AxiosRequest from '../utils/axios.utils';
import axios from 'axios';
import mime from 'mime';
import { getCurrentLocation } from '../utils/geoLocation.utils';



export const UploadContractorDetails = async (snaggingData, SessionData) => {
    const formData = new FormData();
    formData.append('SnagId', snaggingData.OnlineDataId);
    formData.append('RecertificationComments', snaggingData.RootCause.trim());
    formData.append('OprationByUserId', SessionData.UserId);
    //formData.append('CorrectiveAction', snaggingData.CorrectiveAction.trim());
    //formData.append('PreventiveAction', snaggingData.PreventiveAction.trim());

    /* ========  This Is Working For Image Upload ===== */
    if (snaggingData.ImagePathContractor.length > 0) {
        const imageFilePath =
            Platform.OS === 'android'
                ? snaggingData.ImagePathContractor
                : snaggingData.ImagePathContractor.replace('file://', '');
        const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

        formData.append('RectificationAttachmentFile', {
            uri: imageFilePath,
            type: mime.getType(imageFilePath), // 'image/jpg',
            name: imageFileName,
        });
    }

    let apiResult = await AxiosRequest({
        url: '/Snag/FixSnag',
        method: 'POST',
        headers: { 'Content-Type': 'multipart/form-data' },
        data: formData,
    })
        .then((response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                data: {},
            };
            if (response.status !== 200) {
                //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                return returnData;
            }
            if (response.data.status === false) {
                returnData.success = false;
                returnData.errorMessage = 'Some Error Occurred At Server Side.';
                return returnData;
            }

            return returnData;
        })
        .catch((errorDetails) => {
            console.log('ERROR : ', JSON.stringify(response));
            return {
                success: false,
                errorMessage: errorDetails.message,
                data: {},
            };
        });

    let deleteChildResult = await AxiosRequest({
        url: `/Snag/DeleteSnag?SnagId=${snaggingData.OnlineDataId}`,
        method: 'GET',
    })
        .then(async (response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                data: {},
            };

            if (response.status !== 200) {
                //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                return returnData;
            }
            if (response.data.status === false) {
                returnData.success = false;
                returnData.errorMessage = 'Some Error Occurred At Server Side.';
                return returnData;
            }
            returnData.data = response.data.data;
            return returnData;
        })
        .catch((errorDetails) => {
            console.log('Error : ', JSON.stringify(errorDetails));
            return {
                success: false,
                errorMessage: errorDetails.message,
                data: {},
            };
        });
    console.log('Deleted Old Child : ', deleteChildResult);

    return await UploadSnaggingDetails_Child(
        snaggingData.CheckListData,
        { data: snaggingData.OnlineDataId, success:true },
        'update',
        SessionData.UserId
    );
};

export const UploadSnaggingDetails = async (snaggingData, SessionData) => {
    const res = await getCurrentLocation(snaggingData?.SubmitLat , snaggingData?.SubmitLong );  
    let requestBody = JSON.stringify({
        projectId: snaggingData.ProjectID,
        projectName: snaggingData.ProjectName,
        phaseId: snaggingData.PhaseId,
        phaseName: snaggingData.PhaseName,
        towerId: snaggingData.TowerId,
        towerName: snaggingData.TowerName,
        floorId: snaggingData.FloorId,
        floorName: snaggingData.FloorId + '',
        flatId: snaggingData.FlatId,
        flatName: snaggingData.FlatNo + '',
        locationId: 1,
        locationName: 'Bedroom',
        locationDesc: snaggingData.MasterLocation,
        contractorId: snaggingData.ContractorId,
        contractorName: snaggingData.ContractorName,
        activityId: snaggingData.ActivityId,
        activityName: snaggingData.ActivityName,
        insertedBy: SessionData.UserId,
        uploadedUserLocation: res.uploadedUserLocation,
        isInsideGeoFencingArea: snaggingData.UserWithinFence == 0 ?false:true,
        submittedLatitude: snaggingData.SubmitLat,
        submittedLongitude: snaggingData.SubmitLong,
        uploadedLatitude: res.uploadedLatitude,
        uploadedLongitude: res.uploadedLongitude,
        distance:res.draftAddress,
    });
    let apiResult = await AxiosRequest({
        url: '/Snag/Save',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: requestBody,
    })
        .then(async (response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                data: {},
            };

            if (response.status !== 200) {
                //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                return returnData;
            }
            if (response.data.status === false) {
                returnData.success = false;
                returnData.errorMessage = 'Some Error Occurred At Server Side.';
                return returnData;
            }
            returnData.data = response.data.data;
            return returnData;
        })
        .catch((errorDetails) => {
            console.log('Error : ', JSON.stringify(errorDetails));
            return {
                success: false,
                errorMessage: errorDetails.message,
                data: {},
            };
        });
    return await UploadSnaggingDetails_Child(snaggingData.CheckListData, apiResult, 'insert', SessionData.UserId);
};

export const UploadRejectedSnaggingDetails = async (snaggingData, SessionData) => {
    let requestBody = JSON.stringify({
        snagId: snaggingData.OnlineDataId,
        projectId: snaggingData.ProjectID,
        projectName: snaggingData.ProjectName,
        phaseId: snaggingData.PhaseId,
        phaseName: snaggingData.PhaseName,
        towerId: snaggingData.TowerId,
        towerName: snaggingData.TowerName,
        floorId: snaggingData.FloorId,
        floorName: snaggingData.FloorId + '',
        flatId: snaggingData.FlatId,
        flatName: snaggingData.FlatNo + '',
        locationId: 1,
        locationName: 'Bedroom',
        locationDesc: snaggingData.MasterLocation,
        contractorId: snaggingData.ContractorId,
        contractorName: snaggingData.ContractorName,
        activityId: snaggingData.ActivityId,
        activityName: snaggingData.ActivityName,
        insertedBy: SessionData.UserId,
        status: 1,
    });

    let apiResult = await AxiosRequest({
        url: '/Snag/Save',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: requestBody,
    })
        .then(async (response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                data: {},
            };

            if (response.status !== 200) {
                //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                return returnData;
            }
            if (response.data.status === false) {
                returnData.success = false;
                returnData.errorMessage = 'Some Error Occurred At Server Side.';
                return returnData;
            }
            returnData.data = response.data.data;
            return returnData;            
        })
        .catch((errorDetails) => {
            console.log('Error : ', JSON.stringify(errorDetails));
            return {
                success: false,
                errorMessage: errorDetails.message,
                data: {},
            };
        });

    let deleteChildResult = await AxiosRequest({
        url: `/Snag/DeleteSnag?SnagId=${snaggingData.OnlineDataId}`,
        method: 'GET',
    })
        .then(async (response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                data: {},
            };

            if (response.status !== 200) {
                //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                return returnData;
            }
            if (response.data.status === false) {
                returnData.success = false;
                returnData.errorMessage = 'Some Error Occurred At Server Side.';
                return returnData;
            }
            returnData.data = response.data.data;
            return returnData;
        })
        .catch((errorDetails) => {
            console.log('Error : ', JSON.stringify(errorDetails));
            return {
                success: false,
                errorMessage: errorDetails.message,
                data: {},
            };
        });
    console.log('Deleted Old Child : ', deleteChildResult);
    return await UploadSnaggingDetails_Child(snaggingData.CheckListData, apiResult, 'update', SessionData.UserId);
};

const UploadSnaggingDetails_Child = async (CheckListData, apiResult, operationPerformed, userId) => {
    let masterId = apiResult.data;
    //console.log('====================================');
    //console.log('Snag Child List Updated ', CheckListData.length);
    //console.log('====================================');
    for (let i = 0; i < CheckListData.length; i++) {
        let singleCheckListItem = CheckListData[i];
        let answer = null;
        if (
            singleCheckListItem.Answer.trim().toLowerCase() === 'yes' ||
            singleCheckListItem.Answer.trim().toLowerCase() === 'pass'
        ) {
            answer = true;
            if (operationPerformed === 'reject') {
                operationPerformed = 'approve';
            }
        }
        if (
            singleCheckListItem.Answer.trim().toLowerCase() === 'no' ||
            singleCheckListItem.Answer.trim().toLowerCase() === 'fail'
        ) {
            answer = false;
        }

        const formData = new FormData();
        formData.append('SnagId', masterId);
        formData.append('CheckListId', singleCheckListItem.ItemId);
        formData.append('ItemName', singleCheckListItem.ItemName);
        if (answer != null) {
            formData.append('Ans', answer);
        }
        formData.append('Description', singleCheckListItem.Remarks);
        formData.append('PMCDescription', singleCheckListItem.PMCDescription);
        formData.append('GroupId', singleCheckListItem.GroupId);
        formData.append('GroupName', singleCheckListItem.GroupName);
        formData.append('OprationPerformed', operationPerformed);
        formData.append('OprationByUserId', userId);

        if (singleCheckListItem?.ImagePath1?.length > 0) {
            const imageFilePath =
                Platform.OS === 'android'
                    ? singleCheckListItem.ImagePath1
                    : singleCheckListItem.ImagePath1.replace('file://', '');
            const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

            formData.append('AttachmentFile1', {
                uri: imageFilePath,
                type: mime.getType(imageFilePath), // 'image/jpg',
                name: imageFileName,
            });
        }

        if (singleCheckListItem?.ImagePath2?.length > 0) {
            const imageFilePath =
                Platform.OS === 'android'
                    ? singleCheckListItem.ImagePath2
                    : singleCheckListItem.ImagePath2.replace('file://', '');
            const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

            formData.append('AttachmentFile2', {
                uri: imageFilePath,
                type: mime.getType(imageFilePath), // 'image/jpg',
                name: imageFileName,
            });
        }

        if (singleCheckListItem?.ImagePath3?.length > 0) {
            const imageFilePath =
                Platform.OS === 'android'
                    ? singleCheckListItem.ImagePath3
                    : singleCheckListItem.ImagePath3.replace('file://', '');
            const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

            formData.append('AttachmentFile3', {
                uri: imageFilePath,
                type: mime.getType(imageFilePath), // 'image/jpg',
                name: imageFileName,
            });
        }

        let childApiResult = await AxiosRequest({
            url: '/Snag/SaveSnagCL',
            method: 'POST',
            headers: { 'Content-Type': 'multipart/form-data' },
            data: formData,
        })
            .then(async (response) => {
                const returnData = {
                    success: true,
                    errorMessage: '',
                    data: {},
                };

                if (response.status !== 200) {
                    //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                    returnData.success = false;
                    returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                    return returnData;
                }
                if (response.data.status === false) {
                    returnData.success = false;
                    returnData.errorMessage = 'Some Error Occurred At Server Side.';
                    return returnData;
                }
                returnData.data = response.data.data;
                return returnData;
            })
            .catch((errorDetails) => {
                console.log('Error : ', JSON.stringify(errorDetails));
                //console.log('Error : ', errorDetails);
                return {
                    success: false,
                    errorMessage: errorDetails.message,
                    data: {},
                };
            });
    }
    return apiResult;
};

export const UploadSnaggingApproval = async (snaggingData, SessionData) => {
    let requestBody = JSON.stringify({
        snagId: snaggingData.OnlineDataId,
        isApproved: snaggingData.IsRejected === 1 ? false : true,
        rejectReason: snaggingData.RejectionReason,
    });
    //console.log('====================================');
    //console.log(requestBody);
    //console.log('====================================');
    let apiResult = await AxiosRequest({
        url: '/Snag/Approve',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        data: requestBody,
    })
        .then(async (response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                data: {},
            };

            if (response.status !== 200) {
                //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                return returnData;
            }
            if (response.data.status === false) {
                returnData.success = false;
                returnData.errorMessage = 'Some Error Occurred At Server Side.';
                return returnData;
            }
            returnData.data = response.data.data;
            return returnData;
        })
        .catch((errorDetails) => {
            console.log('Error : ', JSON.stringify(errorDetails));
            return {
                success: false,
                errorMessage: errorDetails.message,
                data: {},
            };
        });

    let deleteChildResult = await AxiosRequest({
        url: `/Snag/DeleteSnag?SnagId=${snaggingData.OnlineDataId}`,
        method: 'GET',
    })
        .then(async (response) => {
            const returnData = {
                success: true,
                errorMessage: '',
                data: {},
            };

            if (response.status !== 200) {
                //Alert.alert('Error', 'Something Went Wrong At Server Side.');
                returnData.success = false;
                returnData.errorMessage = 'Something Went Wrong (Unable To Communicate With Server)';
                return returnData;
            }
            if (response.data.status === false) {
                returnData.success = false;
                returnData.errorMessage = 'Some Error Occurred At Server Side.';
                return returnData;
            }
            returnData.data = response.data.data;
            return returnData;
        })
        .catch((errorDetails) => {
            console.log('Error : ', JSON.stringify(errorDetails));
            return {
                success: false,
                errorMessage: errorDetails.message,
                data: {},
            };
        });
    console.log('Deleted Old Child : ', deleteChildResult);

    return await UploadSnaggingDetails_Child(
        snaggingData.CheckListData,
        { data: snaggingData.OnlineDataId, success: true },
        'reject',
        SessionData.UserId
    );
};
