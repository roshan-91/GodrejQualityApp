import AxiosRequest from '../utils/axios.utils';
import mime from 'mime';



export const UploadContractorDetailsForPMCheckFailed = async (pmCheckFailedData, SessionData) => {
    const formData = new FormData();
    formData.append('ResponceId', pmCheckFailedData.OnlineDataId);
    formData.append('RootCase', pmCheckFailedData.RootCause.trim());
    formData.append('CorrectiveAction', pmCheckFailedData.CorrectiveAction.trim());
    formData.append('Correction', pmCheckFailedData.PreventiveAction.trim());
    formData.append('FixedBy', SessionData.UserId);

    if (
        pmCheckFailedData.ImagePathContractor.length > 0 &&
        pmCheckFailedData.ImagePathContractor.includes('ContentFiles') === false
    ) {
        const imageFilePath =
            Platform.OS === 'android'
                ? pmCheckFailedData.ImagePathContractor
                : pmCheckFailedData.ImagePathContractor.replace('file://', '');
        const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

        formData.append('AttachmentFile1', {
            uri: imageFilePath,
            type: mime.getType(imageFilePath), // 'image/jpg',
            name: imageFileName,
        });
    }
    if (
        pmCheckFailedData.ImagePathContractor2.length > 0 &&
        pmCheckFailedData.ImagePathContractor2.includes('ContentFiles') === false
    ) {
        const imageFilePath =
            Platform.OS === 'android'
                ? pmCheckFailedData.ImagePathContractor2
                : pmCheckFailedData.ImagePathContractor2.replace('file://', '');
        const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

        formData.append('AttachmentFile2', {
            uri: imageFilePath,
            type: mime.getType(imageFilePath), // 'image/jpg',
            name: imageFileName,
        });
    }
    if (
        pmCheckFailedData.ImagePathContractor3.length > 0 &&
        pmCheckFailedData.ImagePathContractor3.includes('ContentFiles') === false
    ) {
        const imageFilePath =
            Platform.OS === 'android'
                ? pmCheckFailedData.ImagePathContractor3
                : pmCheckFailedData.ImagePathContractor3.replace('file://', '');
        const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

        formData.append('AttachmentFile3', {
            uri: imageFilePath,
            type: mime.getType(imageFilePath), // 'image/jpg',
            name: imageFileName,
        });
    }
   
    return AxiosRequest({
        url: '/PMCheck/FixAuditQTCLAsync',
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
            console.log('Error : ', errorDetails);
            return {
                success: false,
                errorMessage: errorDetails.message,
                data: {},
            };
        });
};

export const UploadPMCApprovalForPMCheckFailed = async (pmCheckFailedData, SessionData) => {
    const formData = new FormData();
    formData.append('ResponceId', pmCheckFailedData.OnlineDataId);
    formData.append('RejectReason', pmCheckFailedData.RejectionReason.trim());
    formData.append('IsApproved', pmCheckFailedData.FinalStatus === 1 ? true : false);
    formData.append('ApprovedBy', SessionData.UserId);

    if (pmCheckFailedData.ApprovalImage.length > 0) {
        const imageFilePath =
            Platform.OS === 'android' ? pmCheckFailedData.ApprovalImage : pmCheckFailedData.ApprovalImage.replace('file://', '');
        const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

        formData.append('AttachmentFile1', {
            uri: imageFilePath,
            type: mime.getType(imageFilePath), // 'image/jpg',
            name: imageFileName,
        });
    }
    if (pmCheckFailedData.ApprovalImage2.length > 0) {
        const imageFilePath =
            Platform.OS === 'android'
                ? pmCheckFailedData.ApprovalImage2
                : pmCheckFailedData.ApprovalImage2.replace('file://', '');
        const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

        formData.append('AttachmentFile2', {
            uri: imageFilePath,
            type: mime.getType(imageFilePath), // 'image/jpg',
            name: imageFileName,
        });
    }
    if (pmCheckFailedData.ApprovalImage3.length > 0) {
        const imageFilePath =
            Platform.OS === 'android'
                ? pmCheckFailedData.ApprovalImage3
                : pmCheckFailedData.ApprovalImage3.replace('file://', '');
        const imageFileName = imageFilePath.substring(imageFilePath.lastIndexOf('/') + 1, imageFilePath.length);

        formData.append('AttachmentFile3', {
            uri: imageFilePath,
            type: mime.getType(imageFilePath), // 'image/jpg',
            name: imageFileName,
        });
    }

    // console.log('===REJECTED DATA=================================');
    //console.log(formData);
    

    return AxiosRequest({
        url: '/PMCheck/ApproveReject',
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

            console.log('APPROVAL Data : ', response.data);

            return returnData;
        })
        .catch((errorDetails) => {
            console.log('Error : ', errorDetails);
            const errorMessage = errorDetails.response?.data?.message || errorDetails.message || 'Unknown error occurred';
            return {
                success: false,
                errorMessage: errorMessage,
                data: {},
            };
        });
};
