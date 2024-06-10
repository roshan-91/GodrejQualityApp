import AxiosRequest from '../utils/axios.utils';

import mime from 'mime';



export const UploadZCEOCheck = async (rhcheckData, SessionData) => {
    let requestBody = JSON.stringify({
        projectId: rhcheckData.ProjectID,
        projectName: rhcheckData.ProjectName,
        phaseId: rhcheckData.PhaseId,
        phaseName: rhcheckData.PhaseName,
        towerId: rhcheckData.TowerId,
        towerName: rhcheckData.TowerName,
        floorId: rhcheckData.FloorId,
        floorName: rhcheckData.FloorId + '',
        flatId: rhcheckData.FlatId,
        flatName: rhcheckData.FlatNo + '',
        locationId: 1,
        locationName: 'Bedroom',
        locationDesc: rhcheckData.MasterLocation,
        contractorId: rhcheckData.ContractorId,
        contractorName: rhcheckData.ContractorName,
        activityId: rhcheckData.ActivityId,
        activityName: rhcheckData.ActivityName,
        insertedBy: SessionData.UserId,
    });
    
    let apiResult = await AxiosRequest({
        url: '/ZCEOCheck/Save',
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

    return await UploadZCEOCheck_Child(rhcheckData.CheckListData, apiResult, 'insert', SessionData.UserId);
};

const UploadZCEOCheck_Child = async (CheckListData, apiResult, operationPerformed, userId) => {
    let masterId = apiResult.data;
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
        formData.append('AuditId', masterId);
        formData.append('CheckListId', singleCheckListItem.ItemId);
        formData.append('ItemName', singleCheckListItem.ItemName);
        if (answer != null) {
            formData.append('Ans', answer);
        }
        formData.append('Description', singleCheckListItem.Remarks);
        formData.append('CCQHourCDescription', singleCheckListItem.CCQHourCDescription);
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
            url: '/ZCEOCheck/SaveZCEOCheckAuditCL',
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

        console.log('CHILD SAVE : ', childApiResult);        
    }

   

    return apiResult;
};
