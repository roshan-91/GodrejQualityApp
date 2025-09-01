import Enums from '../constants/Enums';
import {GetData} from '../store/LocalStorage';
import AxiosRequest from '../utils/axios.utils';
import * as DateTimeHelper from '../utils/datetime.utils';
import mime from 'mime';

export const downloadLidarVerificationList = async (reportType, status) => {
  const sessionData = await GetData('session');
  console.log(reportType, status);

  return AxiosRequest({
    url: '/LiderNc/ListLiderNC',
    method: 'GET',
    params: {
      userId: sessionData.UserId,
      reporttype: reportType,
      status: status,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        resData: {},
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
        returnData.errorMessage =
          'Something Went Wrong (No Data Received From Server)';
        return returnData;
      }

      returnData.resData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        resData: {},
      };
    });
};

export const gplVerifyLidarNc = async (itemData, status) => {
  const sessionData = await GetData('session');

  let requestBody;

  // this is for not valid lidar nc where status is false
  if (!status) {
    requestBody = {
      liderNcId: itemData.liderNcId,
      isCompliance: status,
      userId: sessionData.UserId,
    };
  } else {
    requestBody = {
      liderNcId: itemData.Id,
      isCompliance: status,
      userId: sessionData.UserId,
      contractorId: itemData.Contractor.value.Id,
      towerInchargeId: itemData.TowerIncharge.value.Id,
      activityId: itemData.Activity.value.Id,
      nCname: itemData.NC.value.Name,
      ncNatureOfOccurs: itemData.NatureOfOccurrence.value.Name,
      ncComments: itemData.Comments.value.trim(),
      ncClosedDate: DateTimeHelper.convertToISO(itemData.ClosureDate.value),
    };
  }

  return AxiosRequest({
    url: '/LiderNc/IsApproved',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: requestBody,
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        resData: {},
      };
      console.log(response.data.status);

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)';
        return returnData;
      }
      if (response.data.status === false) {
        returnData.success = false;
        returnData.errorMessage =
          'Something Went Wrong (No Data Received From Server)';
        return returnData;
      }

      returnData.resData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        resData: {},
      };
    });
};

export const UploadLidarNContractorDetails = async (ncData, SessionData) => {
  const sessionData = await GetData('session');
  const formData = new FormData();
  formData.append('LiderNcId', ncData.Id);
  formData.append('Status', ncData.Status);
  formData.append('RootCause', ncData.RootCause.trim());
  formData.append('Correction', ncData.Correction.trim());
  formData.append('CorrectiveAction', ncData.CorrectiveAction.trim());
  formData.append('UserId', sessionData.UserId);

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

    formData.append('LiderImage1', {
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

    formData.append('LiderImage2', {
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

    formData.append('LiderImage3', {
      uri: imageFilePath,
      type: mime.getType(imageFilePath), // 'image/jpg',
      name: imageFileName,
    });
  }

  return AxiosRequest({
    url: '/LiderNc/Compliance',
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

export const GplApproveRejectLidarNc = async ncData => {
  try {
    const sessionData = await GetData('session');
    const formData = new FormData();
    console.log(ncData);

    formData.append('LiderNcId', ncData.Id);
    formData.append('Status', ncData.Status);
    formData.append('RejectReason', ncData?.RejectReason);
    formData.append('UserId', sessionData.UserId);

    const appendImageIfValid = (imagePath, key) => {
      if (imagePath?.length > 0 && !imagePath.includes('ContentFiles')) {
        const cleanPath =
          Platform.OS === 'android'
            ? imagePath
            : imagePath.replace('file://', '');
        const imageName = cleanPath.substring(cleanPath.lastIndexOf('/') + 1);
        const imageType = mime.getType(cleanPath) || 'image/jpeg';

        formData.append(key, {
          uri: cleanPath,
          type: imageType,
          name: imageName,
        });
      }
    };

    // Add up to 3 optional images
    appendImageIfValid(ncData.ImagePathContractor, 'LiderImage1');
    appendImageIfValid(ncData.ImagePathContractor2, 'LiderImage2');
    appendImageIfValid(ncData.ImagePathContractor3, 'LiderImage3');

    const response = await AxiosRequest({
      url: '/LiderNc/UpdateNcStatus',
      method: 'POST',
      headers: {'Content-Type': 'multipart/form-data'},
      data: formData,
    });
    console.log(response.data);

    if (response.status !== 200 || response.data?.status === false) {
      return {
        success: false,
        errorMessage:
          'Something went wrong while communicating with the server.',
        data: {},
      };
    }

    return {
      success: true,
      errorMessage: '',
      data: response.data,
    };
  } catch (error) {
    console.error('GplApproveRejectLidarNc Error:', error);
    return {
      success: false,
      errorMessage: error.message || 'Unexpected error occurred.',
      data: {},
    };
  }
};

export const downloadHistoricalLidarNc = async ncId => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/LiderNc/List',
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    params: {
      pageNumber: 0,
      pageSize: 100,
      userId: sessionData.UserId,
      liderNcId: ncId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        ncData: {},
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
        returnData.errorMessage =
          'Something Went Wrong (No Data Received From Server)';
        return returnData;
      }

      returnData.ncData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        ncData: {},
      };
    });
};
