import Enums from '../constants/Enums';
import {GetData} from '../store/LocalStorage';
import AxiosRequest from '../utils/axios.utils';

import mime from 'mime';
export const uploadTestRepoList = async (data, sessionId) => {
  try {
    const formData = new FormData();

    formData.append('MaterialId', data.MaterialId);
    formData.append('ProjectId', data.ProjectId);
    formData.append('BrandName', data.BrandName);
    formData.append(
      'IsBrandApproved',
      data.BrandApprovedId == 0 ? true : false,
    );
    formData.append('TestType', data.TestTypeId);
    formData.append('MaterialClass', data.MaterialClass);
    // formData.append('Quantity', data.Quantity + ' ' + data.Unit);
    formData.append('Quantity', data.Quantity);
    formData.append('Supplier', data.SupplierName);

    formData.append('ProcurementBy', data.ProcurmentName);
    formData.append('ContractorName', data.Contractor);
    formData.append('WorkOrder', data.WorkOrder);
    formData.append('Grade', data.Grade);
    formData.append('userId', sessionId.UserId);

    if (data.TestResult && data.TestResult.length > 0) {
      data.TestResult.forEach((test, index) => {
        formData.append(`TestNames[${index}].TestRepositoryId`, test.MasterId);
        formData.append(`TestNames[${index}].Name`, test.TestName);
        formData.append(`TestNames[${index}].Value`, test.TestValue);
        formData.append(`TestNames[${index}].Result`, test.TestResult);
        formData.append(`TestNames[${index}].Remark`, test.TestRemark);
      });
    }

    console.log(data.Attachment);

    // pdf zip
    if (data?.Attachment?.length > 0) {
      const imageFilePath =
        Platform.OS === 'android'
          ? data.Attachment
          : data.Attachment.replace('file://', '');
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
      );

      formData.append('Attachment', {
        uri: imageFilePath,
        type: mime.getType(imageFilePath) || 'application/pdf',
        name: 'document.pdf',
      });
    }

    const isContractor = sessionId.Category === Enums.USER_TYPE.CONTRACTOR;
    const isEmployeeOrPMC =
      sessionId.Category === Enums.USER_TYPE.Employee ||
      sessionId.Category === Enums.USER_TYPE.PMC;

    const baseKey = isContractor
      ? 'ContractorImage'
      : isEmployeeOrPMC
      ? 'GplImage'
      : null;

    if (baseKey) {
      for (let i = 1; i <= 3; i++) {
        const imagePath = data?.[`ImagePath${i}`];

        if (imagePath?.length > 0) {
          const imageFilePath =
            Platform.OS === 'android'
              ? imagePath
              : imagePath.replace('file://', '');
          const imageFileName = imageFilePath.substring(
            imageFilePath.lastIndexOf('/') + 1,
          );

          formData.append(`${baseKey}${i}`, {
            uri: imageFilePath,
            type: mime.getType(imageFilePath),
            name: imageFileName,
          });
        }
      }
    }

    const response = await AxiosRequest({
      url: `/TestRepository/Save`,
      method: 'POST',
      headers: {'Content-Type': 'multipart/form-data'},
      data: formData,
    });

    // Handling response
    if (response.status !== 200 || response.data.status === false) {
      throw new Error('Something Went Wrong (No Data Received From Server)');
    }

    return {
      success: true,
      errorMessage: '',
      geoFenceData: response.data.data,
    };
  } catch (error) {
    console.error('Upload TestRepo Error:', error);
    return {
      success: false,
      errorMessage: error.message || 'Unexpected Error Occurred',
      geoFenceData: {},
    };
  }
};

export const uploadGPLTestRepoApproveReject = async (data, sessionId) => {
  try {
    const formData = new FormData();

    formData.append('Id', data.OnlineDataId);
    formData.append('Status', data.Status == 4 ? 2 : data.Status);
    formData.append('Updateby', sessionId.UserId);
    formData.append('Reason', data.Comment);

    if (data?.Attachment?.length > 0) {
      const imageFilePath =
        Platform.OS === 'android'
          ? data.Attachment
          : data.Attachment.replace('file://', '');
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
      );

      formData.append('Attachment', {
        uri: imageFilePath,
        type: mime.getType(imageFilePath) || 'application/pdf',
        name: 'document.pdf',
      });
    }

    const baseKey = 'GplImage';

    if (baseKey) {
      for (let i = 1; i <= 3; i++) {
        const imagePath = data?.[`ImagePath${i}`];

        if (imagePath?.length > 0) {
          const imageFilePath =
            Platform.OS === 'android'
              ? imagePath
              : imagePath.replace('file://', '');
          const imageFileName = imageFilePath.substring(
            imageFilePath.lastIndexOf('/') + 1,
          );

          formData.append(`${baseKey}${i}`, {
            uri: imageFilePath,
            type: mime.getType(imageFilePath),
            name: imageFileName,
          });
        }
      }
    }
    console.log('================ ', formData);

    const response = await AxiosRequest({
      url: `/TestRepository/status/update`,
      method: 'POST',
      headers: {'Content-Type': 'multipart/form-data'},
      data: formData,
    });

    // Handling response
    if (response.status !== 200 || response.data.status === false) {
      throw new Error('Something Went Wrong (No Data Received From Server)');
    }

    return {
      success: true,
      errorMessage: '',
      geoFenceData: response.data.data,
    };
  } catch (error) {
    console.error('Upload TestRepo Error:', error);
    return {
      success: false,
      errorMessage: error.message || 'Unexpected Error Occurred',
      geoFenceData: {},
    };
  }
};

export const uploadContractorCompliace = async (data, sessionId) => {
  try {
    const formData = new FormData();

    formData.append('Id', data.OnlineDataId);
    formData.append('Status', 4);
    formData.append('Updateby', sessionId.UserId);
    formData.append('Reason', data.Comment);

    // pdf zip
    if (data?.Attachment?.length > 0) {
      const imageFilePath =
        Platform.OS === 'android'
          ? data.Attachment
          : data.Attachment.replace('file://', '');
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
      );

      formData.append('Attachment', {
        uri: imageFilePath,
        type: mime.getType(imageFilePath) || 'application/pdf',
        name: 'document.pdf',
      });
    }

    const baseKey = 'ContractorImage';

    if (baseKey) {
      for (let i = 1; i <= 3; i++) {
        const imagePath = data?.[`ImagePath${i}`];

        if (imagePath?.length > 0) {
          const imageFilePath =
            Platform.OS === 'android'
              ? imagePath
              : imagePath.replace('file://', '');
          const imageFileName = imageFilePath.substring(
            imageFilePath.lastIndexOf('/') + 1,
          );

          formData.append(`${baseKey}${i}`, {
            uri: imageFilePath,
            type: mime.getType(imageFilePath),
            name: imageFileName,
          });
        }
      }
    }
    console.log(
      '========================================= contractor ',
      formData,
    );

    const response = await AxiosRequest({
      url: `/TestRepository/status/compliance`,
      method: 'POST',
      headers: {'Content-Type': 'multipart/form-data'},
      data: formData,
    });

    // Handling response
    if (response.status !== 200 || response.data.status === false) {
      throw new Error('Something Went Wrong (No Data Received From Server)');
    }

    return {
      success: true,
      errorMessage: '',
      geoFenceData: response.data.data,
    };
  } catch (error) {
    console.error('Upload TestRepo Error:', error);
    return {
      success: false,
      errorMessage: error.message || 'Unexpected Error Occurred',
      geoFenceData: {},
    };
  }
};
