import AxiosRequest from '../utils/axios.utils';
import {GetData} from './../store/LocalStorage';
import mime from 'mime';

import * as DateHelper from './../utils/datetime.utils';
import {getCurrentLocation} from '../utils/geoLocation.utils';

export const UploadNCDetails = async (ncData, SessionData) => {
  const res = await getCurrentLocation(ncData?.SubmitLat, ncData?.SubmitLong);

  const formData = new FormData();
  formData.append('submittedUserLocation', res?.draftAddress);
  formData.append('uploadedUserLocation', res?.uploadedUserLocation);
  formData.append(
    'isInsideGeoFencingArea',
    ncData.UserWithinFence == 0 ? false : true,
  );
  formData.append('submittedLatitude', ncData.SubmitLat);
  formData.append('submittedLongitude', ncData.SubmitLong);
  formData.append('uploadedLatitude', res?.uploadedLatitude);
  formData.append('uploadedLongitude', res?.uploadedLongitude);
  formData.append('distance', ncData.Distance);
  formData.append('ProjectId', ncData.ProjectID);
  formData.append('ProjectName', ncData.ProjectName);
  formData.append('TowerId', ncData.TowerId);
  formData.append('TowerName', ncData.TowerName);
  formData.append('PhaseId', ncData.PhaseId);
  formData.append('PhaseName', ncData.PhaseName);
  formData.append('FlatId', ncData.FlatId);
  formData.append('FlatName', ncData.FlatNo);
  formData.append('FloorId', ncData.FloorId);
  formData.append('FloorName', ncData.FloorName);
  formData.append('ContractorId', ncData.ContractorId);
  formData.append('ContractorName', ncData.ContractorName);
  formData.append('LocationId', 1);
  formData.append('LocationName', 'Bedroom');
  formData.append('LocationDesc', ncData.MasterLocation);
  formData.append('ActivityId', ncData.ActivityId);
  formData.append('TowerInchargeId', ncData.TowerInchargeId);
  formData.append('TowerIncharge', ncData.TowerInchargeName);
  formData.append('NCId', ncData.NCId);
  formData.append('NcName', ncData.NCName);
  formData.append('SeverityofNCId', ncData.SeverityId);
  formData.append('OccuranceId', ncData.NatureOfOccurrenceId);
  formData.append('Comments', ncData.NCComments);
  formData.append(
    'CloserDate',
    DateHelper.ConvertToSqlFormat(ncData.ClosureDate),
  );
  formData.append('InsertedBy', SessionData.UserId);
  formData.append('OprationByUserId', SessionData.UserId);

  // formData.append('UpdatedBy', 0);
  // formData.append('IsRejected', false);
  // formData.append('NCRecordId', 0);
  // formData.append('Status', 0);

  //  ncData.ImagePath

  //formData.append('AttachmentFile', ncData.ImagePath);

  // string as a byte array send
  //let imageBlob = await FileSystem.readAsStringAsync(imageFilePath, { encoding: FileSystem.EncodingType.Base64 });
  //imageBlob = 'data:image/jpg;base64,'+imageBlob;
  //formData.append('AttachmentFile', imageBlob, imageFileName);

  //formData.append('AttachmentFile', imageFileName);

  /* ========  This Is Working For Image Upload ===== */
  if (ncData.ImagePath.length > 0) {
    const imageFilePath =
      Platform.OS === 'android'
        ? ncData.ImagePath
        : ncData.ImagePath.replace('file://', '');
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
  if (ncData.ImagePath2.length > 0) {
    const imageFilePath =
      Platform.OS === 'android'
        ? ncData.ImagePath2
        : ncData.ImagePath2.replace('file://', '');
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
  if (ncData.ImagePath3.length > 0) {
    const imageFilePath =
      Platform.OS === 'android'
        ? ncData.ImagePath3
        : ncData.ImagePath3.replace('file://', '');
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

  return AxiosRequest({
    url: '/NC/Save',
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

      return returnData;
    })
    .catch(errorDetails => {
      console.log('Error :- ', JSON.stringify(errorDetails));
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
};

export const UploadContractorDetails = async (ncData, SessionData) => {
  const formData = new FormData();
  formData.append('NCRecordId', ncData.OnlineDataId);
  formData.append('RootCause', ncData.RootCause.trim());
  formData.append('CorrectiveAction', ncData.CorrectiveAction.trim());
  formData.append('PrventiveAction', ncData.PreventiveAction.trim());
  formData.append('OprationByUserId', SessionData.UserId);

  if (
    ncData.ImagePathContractor.length > 0 &&
    ncData.ImagePathContractor.includes('ContentFiles') === false
  ) {
    const imageFilePath =
      Platform.OS === 'android'
        ? ncData.ImagePathContractor
        : ncData.ImagePathContractor.replace('file://', '');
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
  if (
    ncData.ImagePathContractor2.length > 0 &&
    ncData.ImagePathContractor2.includes('ContentFiles') === false
  ) {
    const imageFilePath =
      Platform.OS === 'android'
        ? ncData.ImagePathContractor2
        : ncData.ImagePathContractor2.replace('file://', '');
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
  if (
    ncData.ImagePathContractor3.length > 0 &&
    ncData.ImagePathContractor3.includes('ContentFiles') === false
  ) {
    const imageFilePath =
      Platform.OS === 'android'
        ? ncData.ImagePathContractor3
        : ncData.ImagePathContractor3.replace('file://', '');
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

  return AxiosRequest({
    url: '/NC/Compliance',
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

      return returnData;
    })
    .catch(errorDetails => {
      console.log('Error : ', errorDetails);
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
};

export const UploadPMCApproval = async (ncData, SessionData) => {
  const formData = new FormData();
  formData.append('NCRecordId', ncData.OnlineDataId);
  formData.append('Reason', ncData.RejectionReason);
  formData.append('IsRejected', ncData.FinalStatus === 1 ? false : true);
  formData.append('OprationByUserId', SessionData.UserId);

  if (ncData.ApprovalImage.length > 0) {
    const imageFilePath =
      Platform.OS === 'android'
        ? ncData.ApprovalImage
        : ncData.ApprovalImage.replace('file://', '');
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
  if (ncData.ApprovalImage2.length > 0) {
    const imageFilePath =
      Platform.OS === 'android'
        ? ncData.ApprovalImage2
        : ncData.ApprovalImage2.replace('file://', '');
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
  if (ncData.ApprovalImage3.length > 0) {
    const imageFilePath =
      Platform.OS === 'android'
        ? ncData.ApprovalImage3
        : ncData.ApprovalImage3.replace('file://', '');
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

  return AxiosRequest({
    url: '/NC/Approve',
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
        if (response.data.message === 'This NC has already been approved.') {
          returnData.errorMessage = `This NC has already been approved.`;
        }
        return returnData;
      }

      return returnData;
    })
    .catch(errorDetails => {
      console.log('Error : ', errorDetails);
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
};

export const UploadFaitAccompli = async onlineId => {
  const sessionData = await GetData('session');
  const formData = new FormData();
  formData.append('NCRecordId', onlineId);
  formData.append('Reason', '-');
  formData.append('OprationByUserId', sessionData.UserId);

  console.log('Herre....');

  return AxiosRequest({
    url: '/NC/FaitAcomply',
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

      console.log('FaitAcomply : ', response.data);

      return returnData;
    })
    .catch(errorDetails => {
      console.log('Error : ', errorDetails);
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
};

export const UploadQualityApproval = async ncData => {
  const sessionData = await GetData('session');
  const formData = new FormData();
  formData.append('NCRecordId', ncData.OnlineDataId);
  //formData.append('Reason', "-");
  formData.append('isApproved', ncData.IsQAApproved === 1 ? false : true);
  formData.append('OprationByUserId', sessionData.UserId);

  return AxiosRequest({
    url: '/NC/ApprovebyQA',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {
      NCId: ncData.OnlineDataId,
      IsApproved: ncData.IsQAApproved === 1 ? true : false,
      InsertedBy: sessionData.UserId,
    },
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

      //console.log('QA Approved : ', response.data);

      return returnData;
    })
    .catch(errorDetails => {
      console.log('Error : ', errorDetails);
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      };
    });
};
