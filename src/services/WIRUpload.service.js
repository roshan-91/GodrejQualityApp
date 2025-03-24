import AxiosRequest from '../utils/axios.utils';
import axios from 'axios';
import mime from 'mime';
import {getCurrentLocation} from '../utils/geoLocation.utils';
import {Alert} from 'react-native';

export const UploadWIRDetails = async (wirData, SessionData) => {
  const res = await getCurrentLocation(wirData?.SubmitLat, wirData?.SubmitLong);
  let requestBody = JSON.stringify({
    projectId: wirData.ProjectID,
    projectName: wirData.ProjectName,
    phaseId: wirData.PhaseId,
    phaseName: wirData.PhaseName,
    towerId: wirData.TowerId,
    towerName: wirData.TowerName,
    floorId: wirData.FloorId,
    floorName: wirData.FloorId + '',
    flatId: wirData.FlatId,
    flatName: wirData.FlatNo + '',
    locationId: 1,
    locationName: 'Bedroom',
    locationDesc: wirData.MasterLocation,
    contractorId: wirData.ContractorId,
    contractorName: wirData.ContractorName,
    activityId: wirData.ActivityId,
    activityName: wirData.ActivityName,
    insertedBy: SessionData.UserId,
    towerInchargeId: wirData.TowerInchargeId,
    towerIncharge: wirData.TowerInchargeName,
    oprationPerformed: 'new',
    submittedUserLocation: res.draftAddress,
    uploadedUserLocation: res.uploadedUserLocation,
    isInsideGeoFencingArea: wirData.UserWithinFence == 0 ? false : true,
    submittedLatitude: wirData.SubmitLat,
    submittedLongitude: wirData.SubmitLong,
    uploadedLatitude: res.uploadedLatitude,
    uploadedLongitude: res.uploadedLongitude,
    distance: wirData?.Distance,
  });

  console.log(
    '=============================== , request body --------',
    requestBody,
  );
  let apiResult = await AxiosRequest({
    url: '/WIR/Save',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: requestBody,
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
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
    .catch(errorDetails => {
      console.log('Error : ', JSON.stringify(errorDetails));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
  return await UploadWIRDetails_Child(
    wirData.CheckListData,
    apiResult,
    'insert',
    SessionData.UserId,
  );
};

export const UploadRejectedWIRDetails = async (
  wirData,
  SessionData,
  operationType,
) => {
  let requestBody = JSON.stringify({
    wirId: wirData.OnlineDataId,
    projectId: wirData.ProjectID,
    projectName: wirData.ProjectName,
    phaseId: wirData.PhaseId,
    phaseName: wirData.PhaseName,
    towerId: wirData.TowerId,
    towerName: wirData.TowerName,
    floorId: wirData.FloorId,
    floorName: wirData.FloorId + '',
    flatId: wirData.FlatId,
    flatName: wirData.FlatNo + '',
    locationId: 1,
    locationName: 'Bedroom',
    locationDesc: wirData.MasterLocation,
    contractorId: wirData.ContractorId,
    contractorName: wirData.ContractorName,
    activityId: wirData.ActivityId,
    activityName: wirData.ActivityName,
    updatedBy: SessionData.UserId,
    status: 1,
    oprationPerformed: operationType,
  });

  let apiResult = await AxiosRequest({
    url: '/WIR/Save',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: requestBody,
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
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
    .catch(errorDetails => {
      console.log('Error : ', JSON.stringify(errorDetails));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });

  let deleteChildResult = await AxiosRequest({
    url: `/WIR/DeleteWir?WIRId=${wirData.OnlineDataId}`,
    method: 'GET',
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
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
    .catch(errorDetails => {
      console.log('Error : ', JSON.stringify(errorDetails));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
  console.log('Deleted Old Child : ', deleteChildResult);
  return await UploadWIRDetails_Child(
    wirData.CheckListData,
    apiResult,
    operationType,
    SessionData.UserId,
  );
};

export const UploadIgonreWIRSQH = async ids => {
  try {
    const response = await AxiosRequest({
      url: '/WIR/IgnoreWir',
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      data: ids,
    });

    const returnData = {
      success: true,
      errorMessage: '',
      data: {},
    };

    if (response.status !== 200) {
      returnData.success = false;
      returnData.errorMessage =
        'Something Went Wrong (Unable To Communicate With Server)';
      return returnData;
    }

    if (response.data.status === false) {
      returnData.success = false;
      returnData.errorMessage = 'Some Error Occurred At Server Side.';
      return returnData;
    }

    returnData.data = response.data.data;
    return returnData;
  } catch (error) {
    console.log('Error:', JSON.stringify(error));
    return {
      success: false,
      errorMessage: error.message,
      data: {},
    };
  }
};

const UploadWIRDetails_Child = async (
  CheckListData,
  apiResult,
  operationPerformed,
  userId,
) => {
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
    formData.append('WIRId', masterId);
    formData.append('CheckListId', singleCheckListItem.ItemId);
    formData.append('ItemName', singleCheckListItem.ItemName);
    if (answer != null) {
      formData.append('Ans', answer);
    }
    formData.append('Description', singleCheckListItem.Remarks);
    formData.append('PMCDescription', singleCheckListItem.PMCDescription);
    formData.append('GroupId', singleCheckListItem.GroupId);
    formData.append('GroupName', singleCheckListItem.GroupName);

    if (singleCheckListItem?.ImagePath1?.length > 0) {
      const imageFilePath =
        Platform.OS === 'android'
          ? singleCheckListItem.ImagePath1
          : singleCheckListItem.ImagePath1.replace('file://', '');
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
        imageFilePath.length,
      );

      // let imageBlob = await FileSystem.readAsStringAsync(imageFilePath, { encoding: FileSystem.EncodingType.Base64 });
      // let imgExtension = imageFileName.substring(imageFileName.lastIndexOf('.')).replace('.', '');
      // imageBlob = `data:image/${imgExtension};base64,` + imageBlob;
      //wirChild.attachmentFile1 = imageBlob;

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

      // let imageBlob = await FileSystem.readAsStringAsync(imageFilePath, { encoding: FileSystem.EncodingType.Base64 });
      // let imgExtension = imageFileName.substring(imageFileName.lastIndexOf('.')).replace('.', '');
      // imageBlob = `data:image/${imgExtension};base64,` + imageBlob;
      // wirChild.attachmentFile2 = imageBlob;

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

      // let imageBlob = await FileSystem.readAsStringAsync(imageFilePath, { encoding: FileSystem.EncodingType.Base64 });
      // let imgExtension = imageFileName.substring(imageFileName.lastIndexOf('.')).replace('.', '');
      // imageBlob = `data:image/${imgExtension};base64,` + imageBlob;
      // wirChild.attachmentFile3 = imageBlob;

      formData.append('AttachmentFile3', {
        uri: imageFilePath,
        type: mime.getType(imageFilePath), // 'image/jpg',
        name: imageFileName,
      });
    }

    formData.append('OprationPerformed', operationPerformed);
    formData.append('OprationByUserId', userId);

    let childApiResult = await AxiosRequest({
      url: '/WIR/SaveWIRCL',
      method: 'POST',
      headers: {'Content-Type': 'multipart/form-data'},
      data: formData,
    })
      .then(async response => {
        const returnData = {
          success: true,
          errorMessage: '',
          data: {},
        };

        if (response.status !== 200) {
          //Alert.alert('Error', 'Something Went Wrong At Server Side.');
          returnData.success = false;
          returnData.errorMessage =
            'Something Went Wrong (Unable To Communicate With Server)';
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
      .catch(errorDetails => {
        console.log('Error : ', JSON.stringify(errorDetails));
        //console.log('Error : ', errorDetails);
        return {
          success: false,
          errorMessage: errorDetails.message,
          data: {},
        };
      });
  }

  // Calling Generate PDF As Per Requirement
  let generatePDFResult = await AxiosRequest({
    url: `/PDF/GeneratePDF?WIRId=${masterId}`,
    method: 'GET',
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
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
    .catch(errorDetails => {
      console.log('Error [GENERATE WIR PDF] : ', JSON.stringify(errorDetails));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
  console.log('GENERATE WIR PDF (', masterId, ') : ', generatePDFResult);

  return apiResult;
};

export const UploadWIRApproval = async (wirData, SessionData) => {
  let requestBody = JSON.stringify({
    wirId: wirData.OnlineDataId,
    isApproved: wirData.IsRejected === 1 ? false : true,
    oprationPerformed: wirData.IsRejected === 1 ? 'reject' : 'approve',
    insertedBy: SessionData.UserId,
    updatedBy: SessionData.UserId,
  });

  let apiResult = await AxiosRequest({
    url: '/WIR/Approve',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: requestBody,
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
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
    .catch(errorDetails => {
      console.log('Error : ', JSON.stringify(errorDetails));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
  return apiResult;
};

export const UploadWIRApprovalSQH = async (wirData, SessionData) => {
  let requestBody = JSON.stringify({
    wirId: wirData.OnlineDataId,
    isApproved: wirData.IsRejected === 1 ? false : true,
    oprationPerformed: wirData.IsRejected === 1 ? 'reject' : 'approve',
    insertedBy: SessionData.UserId,
    updatedBy: SessionData.UserId,
  });

  let apiResult = await AxiosRequest({
    url: '/WIR/SqhApproveReject',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: requestBody,
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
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
    .catch(errorDetails => {
      console.log('Error : ', JSON.stringify(errorDetails));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
  return apiResult;
};

export const UploadQualityApproval = async (wirData, SessionData) => {
  let requestBody = JSON.stringify({
    WIRId: wirData.OnlineDataId,
    IsApproved: wirData.IsQAApproved === 1 ? true : false,
    InsertedBy: SessionData.UserId,
  });

  let apiResult = await AxiosRequest({
    url: '/WIR/ApprovebyQA',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: requestBody,
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      };

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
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
    .catch(errorDetails => {
      console.log('Error : ', JSON.stringify(errorDetails));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
  return apiResult;
};
