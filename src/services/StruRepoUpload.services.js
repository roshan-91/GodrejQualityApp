import AxiosRequest from '../utils/axios.utils';
import axios from 'axios';
import mime from 'mime';
import {getCurrentLocation} from '../utils/geoLocation.utils';
import {Alert} from 'react-native';
import Enums from '../constants/Enums';

export const UploadComplinaceStrRepoGPL = async (data, SessionData) => {
  try {
    const requestBody = JSON.stringify({
      structuralId: data.OnlineDataId,
      updatedBy: SessionData.UserId,
    });

    const apiResult = await AxiosRequest({
      url: '/StructuralReport/ComplianceSave',
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      data: requestBody,
    })
      .then(async response => {
        if (response.status !== 200) {
          return {
            success: false,
            errorMessage: response.data?.message || 'Error at server side.',
            data: {},
          };
        }

        return {
          success: true,
          errorMessage: '',
          data: response.data?.data || {},
        };
      })
      .catch(errorDetails => {
        console.error('Error:', JSON.stringify(errorDetails));
        return {
          success: false,
          errorMessage: errorDetails.message,
          data: {},
        };
      });

    // Handle child uploads
    return await UploadStrRepo_Child(
      data.CheckListData,
      data.OnlineDataId,
      'insert',
      SessionData.UserId,
      (status = 4),
    );
  } catch (error) {
    console.error('Unexpected Error:', error);
    return {
      success: false,
      errorMessage: 'An unexpected error occurred.',
      data: {},
    };
  }
};

export const UploadRejectedComplinaceStrRepoGPL = async (data, SessionData) => {
  try {
    const requestBody = JSON.stringify({
      structuralId: data.OnlineDataId,
      updatedBy: SessionData.UserId,
    });

    const apiResult = await AxiosRequest({
      url: '/StructuralReport/ComplianceSave',
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      data: requestBody,
    });

    if (apiResult.status !== 200 || apiResult.data.status === false) {
      console.error(
        'API Error:',
        apiResult.data?.message || 'Error at server side.',
      );
      return {
        success: false,
        errorMessage: apiResult.data?.message || 'Error at server side.',
        data: {},
      };
    }
  } catch (error) {
    console.error('Unexpected Error:', error);
    return {
      success: false,
      errorMessage: 'An unexpected error occurred.',
      data: {},
    };
  }
  await UploadStrRepo_Child(
    data.CheckListData,
    apiResult.data,
    'insert',
    SessionData.UserId,
    (status = 4),
  );
};

export const UploadStrRepoDetails = async (data, SessionData) => {
  try {
    // Get current location details
    const res = await getCurrentLocation(data?.SubmitLat, data?.SubmitLong);

    const requestBody = JSON.stringify({
      projectId: data.ProjectID,
      phaseId: data.PhaseId,
      towerId: data.TowerId,
      floorId: data.FloorId,
      flatId: data.FlatId,
      locationName: data.MasterLocation,
      consultantId: data.ContractorId,
      activityId: data.ActivityId,
      insertedBy: SessionData.UserId,
      towerInchargeId: data.TowerInchargeId,
    });

    // Make API request
    const apiResult = await AxiosRequest({
      url: '/StructuralReport/Save',
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      data: requestBody,
    })
      .then(async response => {
        if (response.status !== 200 || response.data.status === false) {
          return {
            success: false,
            errorMessage: response.data?.message || 'Error at server side.',
            data: {},
          };
        }

        return {
          success: true,
          errorMessage: '',
          data: response.data?.data || {},
        };
      })
      .catch(errorDetails => {
        console.error('Error:', JSON.stringify(errorDetails));
        return {
          success: false,
          errorMessage: errorDetails.message,
          data: {},
        };
      });
    let temp = await UploadStrRepo_Child(
      data.CheckListData,
      apiResult.data,
      'insert',
      SessionData.UserId,
    );

    return temp;
  } catch (error) {
    console.error('Unexpected Error:', error);
    return {
      success: false,
      errorMessage: 'An unexpected error occurred.',
      data: {},
    };
  }
};

export const UploadApproveRejectConsultant = async (data, SessionData) => {
  try {
    const requestBody = JSON.stringify({
      structuralId: data.OnlineDataId,
      updatedBy: SessionData.UserId,
      isApproved: data.MasterListStatus == Enums.LIST_STATUS.APPROVED ? 1 : 0,
    });

    // API Request
    const apiResult = await AxiosRequest({
      url: '/StructuralReport/ApproveRejectSave',
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      data: requestBody,
    });

    // Check API Response
    if (apiResult.status !== 200 || apiResult.data.status === false) {
      console.error(
        'API Error:',
        apiResult.data?.message || 'Error at server side.',
      );
      return {
        success: false,
        errorMessage: apiResult.data?.message || 'Error at server side.',
        data: {},
      };
    }

    let status = 2;
    if (data.MasterListStatus == Enums.LIST_STATUS.APPROVED) {
      status = 3;
    }

    // Call child function with API result
    const uploadChildResult = await UploadStrRepo_Child(
      data.CheckListData,
      apiResult.data?.data, // Pass only the relevant `data` from the API response
      'insert',
      SessionData.UserId,
      (status = status),
    );

    return uploadChildResult; // Return the result of child upload
  } catch (error) {
    console.error('Unexpected Error:', error);
    return {
      success: false,
      errorMessage: 'An unexpected error occurred.',
      data: {},
    };
  }
};

const UploadStrRepo_Child = async (
  CheckListData,
  apiResult,
  operationPerformed,
  userId,
  status,
) => {
  let masterId = apiResult;

  let returnData = {
    success: true,
    errorMessage: '',
    data: {},
  };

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

    formData.append('StructuralId', masterId);
    if (status) {
      formData.append('Status', status);
    }

    formData.append(
      'responseId',
      singleCheckListItem?.OnlineCheklistId
        ? singleCheckListItem?.OnlineCheklistId
        : 0,
    );

    formData.append('ChecklistId', singleCheckListItem.ItemId);
    formData.append('ItemName', singleCheckListItem.ItemName);
    if (answer != null) {
      formData.append('Answer', answer);
    }
    formData.append('ConsultantDescription', singleCheckListItem.Remarks);
    formData.append('GplDescription', singleCheckListItem.PMCDescription);

    if (singleCheckListItem?.ImagePath1?.length > 0) {
      const imageFilePath =
        Platform.OS === 'android'
          ? singleCheckListItem.ImagePath1
          : singleCheckListItem.ImagePath1.replace('file://', '');
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
        imageFilePath.length,
      );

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
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
        imageFilePath.length,
      );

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
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
        imageFilePath.length,
      );

      formData.append('AttachmentFile3', {
        uri: imageFilePath,
        type: mime.getType(imageFilePath), // 'image/jpg',
        name: imageFileName,
      });
    }

    console.log(
      '================================ form data  ======',
      '\n',
      formData,
    );

    let childApiResult = await AxiosRequest({
      url: '/StructuralReport/SaveChecklist',
      method: 'POST',
      headers: {'Content-Type': 'multipart/form-data'},
      data: formData,
    })
      .then(async response => {
        if (response.status !== 200) {
          returnData.success = false;
          returnData.errorMessage =
            'Something Went Wrong (Unable To Communicate With Server)';
          return returnData;
        }

        returnData.data = response?.data?.data;
        return returnData;
      })
      .catch(errorDetails => {
        // console.log('Error : ', JSON.stringify(errorDetails));
        console.log('Error : ', errorDetails);
        return {
          success: false,
          errorMessage: errorDetails.message,
          data: {},
        };
      });
  }

  return returnData;
};
