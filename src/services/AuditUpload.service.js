import AxiosRequest from '../utils/axios.utils';
import axios from 'axios';
import mime from 'mime';
import {
  deleteAuditChild,
  updateAuditChildStatus,
} from '../utils/localStorage/sqlite.utils';
import {handleError, handleSuccess} from '../utils/flashMsg';
import * as SqliteHelper from '../utils/localStorage/sqlite.utils';

export const UploadContractorDetails = async (auditData, SessionData) => {
  const formData = new FormData();
  formData.append('AuditId', auditData.OnlineDataId);
  formData.append('RootCause', auditData.RootCause.trim());
  formData.append('CorrectiveAction', auditData.CorrectiveAction.trim());
  formData.append('PreventiveAction', auditData.PreventiveAction.trim());
  formData.append('InsertedBy', SessionData.UserId);
  formData.append('AuditPlannerId', auditData.PlannerId);

  /* ========  This Is Working For Image Upload ===== */
  if (auditData.ImagePathContractor.length > 0) {
    const imageFilePath =
      Platform.OS === 'android'
        ? auditData.ImagePathContractor
        : auditData.ImagePathContractor.replace('file://', '');
    const imageFileName = imageFilePath.substring(
      imageFilePath.lastIndexOf('/') + 1,
      imageFilePath.length,
    );

    formData.append('AuditAttchecmentFile', {
      uri: imageFilePath,
      type: mime.getType(imageFilePath), // 'image/jpg',
      name: imageFileName,
    });
  }

  let apiResult = await AxiosRequest({
    url: '/AuditQT/FixAudit',
    method: 'POST',
    headers: {'Content-Type': 'multipart/form-data'},
    data: formData,
  })
    .then(response => {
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
      console.log('ERROR : ', JSON.stringify(response));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });

  let deleteChildResult = await AxiosRequest({
    url: `/AuditQT/DeleteAuditQT?AuditId=${auditData.OnlineDataId}`,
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
  console.log('Deleted Old Child audit fix : ', deleteChildResult);

  return await UploadAuditDetails_Child(
    auditData.CheckListData,
    // { data: auditData.OnlineDataId },
    apiResult,

    'update',
    SessionData.UserId,
  );
};

export const UploadAuditDetails = async (auditData, SessionData) => {
  let requestBody = JSON.stringify({
    projectId: auditData.ProjectID,
    projectName: auditData.ProjectName,
    phaseId: auditData.PhaseId,
    phaseName: auditData.PhaseName,
    towerId: auditData.TowerId,
    towerName: auditData.TowerName,
    floorId: auditData.FloorId,
    floorName: auditData.FloorId + '',
    flatId: auditData.FlatId,
    flatName: auditData.FlatNo + '',
    locationId: 1,
    locationName: 'Bedroom',
    locationDesc: auditData.MasterLocation,
    contractorId: auditData.ContractorId,
    contractorName: auditData.ContractorName,
    activityId: auditData.ActivityId,
    activityName: auditData.ActivityName,
    insertedBy: SessionData.UserId,
    AuditPlannerId: auditData.PlannerId,
  });

  try {
    const response = await AxiosRequest({
      url: '/AuditQT/Save',
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      data: requestBody,
    });

    const returnData = {
      success: true,
      errorMessage: '',
      data: {},
    };
    console.log(
      '============== data =======',
      response.status,
      response.data.status,
    );

    if (response?.status != 200) {
      handleError(
        'Failed to upload Audit Master',
        'Server error occurred. Please try again later.',
      );
      return;
    }

    if (response?.data?.status == false) {
      handleError(
        'Failed to upload Audit Master',
        'Server returned an error. Please contact support if the issue persists.',
      );
      return;
    }

    handleSuccess(
      'Success',
      `Audit master upload successful id ${auditData.Id}`,
    );
    returnData.data = response.data.data;

    await SqliteHelper.deleteAudit(auditData.Id);
    return await UploadAuditDetails_Child(
      auditData.CheckListData,
      returnData,
      'insert',
      SessionData.UserId,
    );
  } catch (errorDetails) {
    console.log(errorDetails);

    handleError(
      'Failed to upload Audit Master',
      'Please check your internet connection and try again.',
    );
    return {
      success: false,
      errorMessage: errorDetails.message,
      data: {},
    };
  }
};

export const UploadRejectedAuditDetails = async (auditData, SessionData) => {
  let requestBody = JSON.stringify({
    auditId: auditData.OnlineDataId,
    projectId: auditData.ProjectID,
    projectName: auditData.ProjectName,
    phaseId: auditData.PhaseId,
    phaseName: auditData.PhaseName,
    towerId: auditData.TowerId,
    towerName: auditData.TowerName,
    floorId: auditData.FloorId,
    floorName: auditData.FloorId + '',
    flatId: auditData.FlatId,
    flatName: auditData.FlatNo + '',
    locationId: 1,
    locationName: 'Bedroom',
    locationDesc: auditData.MasterLocation,
    contractorId: auditData.ContractorId,
    contractorName: auditData.ContractorName,
    activityId: auditData.ActivityId,
    activityName: auditData.ActivityName,
    insertedBy: SessionData.UserId,
    status: 1,
  });

  let apiResult = await AxiosRequest({
    url: '/AuditQT/Save',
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
    url: `/AuditQT/DeleteAuditQT?AuditId=${auditData.OnlineDataId}`,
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

  return await UploadAuditDetails_Child(
    auditData.CheckListData,
    apiResult,
    'update',
    SessionData.UserId,
  );
};

const UploadAuditDetails_Child = async (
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
    formData.append('AuditId', masterId);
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

    let childApiResult = await AxiosRequest({
      url: '/AuditQT/SaveAuditQTCL',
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
          await updateAuditChildStatus(singleCheckListItem.Id, masterId, 0);
          returnData.success = false;
          returnData.errorMessage =
            'Something Went Wrong (Unable To Communicate With Server)';
          return returnData;
        }
        if (response.data.status === false) {
          await updateAuditChildStatus(singleCheckListItem.Id, masterId, 0);
          returnData.success = false;
          returnData.errorMessage = 'Some Error Occurred At Server Side.';
          return returnData;
        }
        returnData.data = response.data.data;
        await deleteAuditChild(singleCheckListItem.Id);

        return returnData;
      })
      .catch(async errorDetails => {
        await updateAuditChildStatus(singleCheckListItem.Id, masterId, 0);
        console.log('Error : ', JSON.stringify(errorDetails));

        return {
          success: false,
          errorMessage: errorDetails.message,
          data: {},
        };
      });
  }

  return apiResult;
};
export const UploadAuditDetails_single_child = async (
  singleCheckListItem,

  operationPerformed,
  userId,
) => {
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
  formData.append('AuditId', singleCheckListItem.MasterId);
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

  let childApiResult = await AxiosRequest({
    url: '/AuditQT/SaveAuditQTCL',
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
    .catch(async errorDetails => {
      console.log('Error : ', JSON.stringify(errorDetails));

      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });

  return childApiResult;
};

export const UploadAuditApproval = async (auditData, SessionData) => {
  let requestBody = JSON.stringify({
    auditId: auditData.OnlineDataId,
    isApproved: auditData.IsRejected === 1 ? false : true,
    rejectReason: auditData.RejectionReason,
    insertedBy: SessionData.UserId,
    auditPlannerId: auditData.PlannerId,
  });

  let apiResult = await AxiosRequest({
    url: '/AuditQT/Approve',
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
    url: `/AuditQT/DeleteAuditQT?AuditId=${auditData.OnlineDataId}`,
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

  return await UploadAuditDetails_Child(
    auditData.CheckListData,
    // { data: auditData.OnlineDataId },
    apiResult,
    'reject',
    SessionData.UserId,
  );
};
