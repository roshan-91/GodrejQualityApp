import AxiosRequest from '../utils/axios.utils';
import {GetData} from '../store/LocalStorage';
import Enums from '../constants/Enums';
import * as dateTimeUtils from '../utils/datetime.utils';

export const getPDReviewList = async () => {
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: '/PD/List',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: {
      pageNumber: 0,
      pageSize: 100,
      userId: sessionData.UserId,
    },
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        pdReviewList: {},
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

      returnData.pdReviewList = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        pdReviewList: {},
      };
    });
};

export const savePDReviewDetails = async pdData => {
  try {
    const sessionData = await GetData('session');

    const reqBody = {
      pdId: pdData?.pdId,
      pdName: sessionData?.UserName,
      projectId: pdData?.projectId?.toString(),
      prviousQSI: '0',
      targetedQSI: pdData?.TargetQSI?.value?.toString(),
      insertedBy: sessionData?.UserId,
      updatedBy: 0,
      isActive: true,
    };

    const response = await AxiosRequest({
      url: '/PD/Save',
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      data: JSON.stringify(reqBody),
    });

    if (response.status !== 200 || response.data.status === false) {
      return {
        success: false,
        errorMessage:
          'Something Went Wrong (Unable To Communicate With Server)',
        reviewID: {},
      };
    }

    const apiResult = {
      success: true,
      errorMessage: '',
      reviewID: response.data.data,
    };

    // ✅ Return the result from savePDReviewItem
    return await savePDReviewItem(pdData, apiResult, sessionData.UserId);
  } catch (error) {
    return {
      success: false,
      errorMessage: error.message,
      reviewID: {},
    };
  }
};

const extractIds = data => {
  if (!data || !Array.isArray(data)) return '';
  return data.map(item => item.id).join(', ');
};
const convertDDMMYYYYtoYYYYMMDD = dateStr => {
  if (!dateStr) {
    return null;
  }
  const [day, month, year] = dateStr.split('-');
  return `${year}-${month}-${day}`;
};

const savePDReviewItem = async (pdData, apiResult, userId) => {
  try {
    const weekNo = await dateTimeUtils.getWeekNumber();
    const monthNo = await dateTimeUtils.getMonthNumber(weekNo);

    const reviewData = {
      reviewRecordId: apiResult.reviewID,
      reviewId: pdData.reviewId,
      pdId: pdData.pdId,
      reviewDate: pdData?.EntryDate?.value,
      actiontoMeetQSI: pdData.ProgressAction?.value,
      qualityIssuesDiscussed: pdData.FatalIssue?.value,
      keyTakeaways: pdData.KeyAction?.value,
      attendees: extractIds(pdData.Attendees?.value),
      comments: pdData.Comments?.value,
      month: monthNo,
      isPDLeave: pdData.PDLeave?.value?.Name === 'Yes',
      startTime: pdData?.StartTime?.time,
      endTime: pdData?.EndTime?.time,
      progressOnIssue: pdData.ProgressAction?.value,
      projectId: pdData.projectId,
      ProgressStatus: pdData.ProgressAction?.value,
    };

    console.log('----- recview data, ', reviewData);

    const response = await AxiosRequest({
      url: '/PD/SaveReview',
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      data: JSON.stringify(reviewData),
    });

    if (response.status !== 200 || response.data.status === false) {
      return {
        success: false,
        errorMessage:
          'Something Went Wrong (Unable To Communicate With Server)',
        reviewID: apiResult.reviewID,
      };
    }

    // ✅ Return final result only after second API call succeeds
    return {
      success: true,
      errorMessage: '',
      reviewID: apiResult.reviewID,
    };
  } catch (error) {
    return {
      success: false,
      errorMessage: error.message,
      reviewID: apiResult.reviewID,
    };
  }
};

//later delete
export const getSingleReview = async monthNo => {
  const sessionData = await GetData('session');
  return AxiosRequest({
    url: `PD/Get?InsertedBy=${sessionData.UserId}&CreatedMonth=${monthNo}`,
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        pdData: {},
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

      returnData.pdData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        pdData: {},
      };
    });
};

export const getPDData = async monthNo => {
  const currentYear = new Date().getFullYear();
  const sessionData = await GetData('session');

  return AxiosRequest({
    url: `PD/Get?userId=${sessionData.UserId}&month=${monthNo}&year=${currentYear}`,
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        pdData: {},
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

      returnData.pdData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        pdData: {},
      };
    });
};

export const getPendingPDReviewList = async (
  pdId,
  reviewId,
  month,
  isFirstReview = false,
) => {
  const sessionData = await GetData('session');
  console.log(
    'data=====================',
    pdId,
    reviewId,
    isFirstReview,
    sessionData.UserId,
    month,
  );
  return AxiosRequest({
    url: `/PD/GetPendingReviewAsync?pdId=${pdId}&reviewId=${reviewId}&isFirstReview=${isFirstReview}&insertedBy=${sessionData.UserId}&month=${month}`,
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        pdReviewList: {},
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

      returnData.pdReviewList = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        pdReviewList: {},
      };
    });
};

export const getReviewList = async (Id, projectId) => {
  console.log(Id, projectId);
  return AxiosRequest({
    url: `PD/PDReview?pdId=${Id}&projectId=${projectId}`,
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
    PDId: Id,
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        singleReviewItem: {},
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

      returnData.singleReviewItem = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        singleReviewItem: {},
      };
    });
};

export const getEmployeeAuditList = async Id => {
  return AxiosRequest({
    url: `AuditQT/Users`,
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        employeeData: {},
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

      returnData.employeeData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        employeeData: {},
      };
    });
};

export const getEmployeeList = async Id => {
  return AxiosRequest({
    url: `Employee/GetProjectWiseEmployeeAsync?projectId=${Id}&pageNumber=0&pageSize=1000`,
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        employeeData: {},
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

      returnData.employeeData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        employeeData: {},
      };
    });
};

export const GetServerDateForPd = async Id => {
  return AxiosRequest({
    url: `PD/GetServerDateForPd`,
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        serverDate: {},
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

      returnData.serverDate = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        serverDate: {},
      };
    });
};

export const getReviewListData = async (pdId, projectId) => {
  const currentYear = new Date().getFullYear();
  const sessionData = await GetData('session');
  return AxiosRequest({
    url: `PD/PDReview?pdId=${pdId}&projectId=${projectId}`,
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        pdData: {},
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

      returnData.pdData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        pdData: {},
      };
    });
};

export const getPreviosQSI = async (monthNo, projectId) => {
  const sessionData = await GetData('session');

  const currentYear = new Date().getFullYear();
  return AxiosRequest({
    url: `Dashboard/QSIReport?Year=${currentYear}&Month=${monthNo}&ProjectId=${projectId}&userId=${sessionData.userId}`,
    method: 'GET',
    headers: {'Content-Type': 'application/json'},
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        pdData: {},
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

      returnData.pdData = response.data.data;

      return returnData;
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        pdData: {},
      };
    });
};
