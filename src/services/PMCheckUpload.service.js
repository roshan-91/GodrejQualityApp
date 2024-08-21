import AxiosRequest from '../utils/axios.utils'
import axios from 'axios'
import mime from 'mime'
import { getCurrentLocation } from '../utils/geoLocation.utils';

export const UploadPMCheck = async (pmcheckData, SessionData) => {

  
  const res = await getCurrentLocation(pmcheckData?.SubmitLat , pmcheckData?.SubmitLong );  

  let requestBody = JSON.stringify({
    projectId: pmcheckData.ProjectID,
    projectName: pmcheckData.ProjectName,
    phaseId: pmcheckData.PhaseId,
    phaseName: pmcheckData.PhaseName,
    towerId: pmcheckData.TowerId,
    towerName: pmcheckData.TowerName,
    floorId: pmcheckData.FloorId,
    floorName: pmcheckData.FloorId + '',
    flatId: pmcheckData.FlatId,
    flatName: pmcheckData.FlatNo + '', 
    locationId: 1,
    locationName: 'Bedroom',
    locationDesc: pmcheckData.MasterLocation,
    contractorId: pmcheckData.ContractorId,
    contractorName: pmcheckData.ContractorName,
    activityId: pmcheckData.ActivityId,
    activityName: pmcheckData.ActivityName,
    insertedBy: SessionData.UserId,
    submittedUserLocation: res?.draftAddress,
    uploadedUserLocation: res?.uploadedUserLocation,
    isInsideGeoFencingArea: pmcheckData.UserWithinFence == 0 ?false:true,
    submittedLatitude: pmcheckData.SubmitLat,
    submittedLongitude: pmcheckData.SubmitLong,
    uploadedLatitude: res?.uploadedLatitude,
    uploadedLongitude: res?.uploadedLongitude,
    distance: pmcheckData.Distance,
  })

  let apiResult = await AxiosRequest({
    url: '/PMCheck/Save',
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    data: requestBody,
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: {},
      }

      if (response.status !== 200) {
        //Alert.alert('Error', 'Something Went Wrong At Server Side.');
        returnData.success = false
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)'
        return returnData
      }
      if (response.data.status === false) {
        returnData.success = false
        returnData.errorMessage = 'Some Error Occurred At Server Side.'
        return returnData
      }
      returnData.data = response.data.data
      return returnData
    })
    .catch(errorDetails => {
      console.log('Error : ', JSON.stringify(errorDetails))
      return {
        success: false,
        errorMessage: errorDetails.message,
        data: {},
      }
    })

  return await UploadPMCheck_Child(
    pmcheckData.CheckListData,
    apiResult,
    'insert',
    SessionData.UserId,
  )
}

const UploadPMCheck_Child = async (
  CheckListData,
  apiResult,
  operationPerformed,
  userId,
) => {
  let masterId = apiResult.data
  for (let i = 0; i < CheckListData.length; i++) {
    let singleCheckListItem = CheckListData[i]
    let answer = null
    if (
      singleCheckListItem.Answer.trim().toLowerCase() === 'yes' ||
      singleCheckListItem.Answer.trim().toLowerCase() === 'pass'
    ) {
      answer = true
      if (operationPerformed === 'reject') {
        operationPerformed = 'approve'
      }
    }
    if (
      singleCheckListItem.Answer.trim().toLowerCase() === 'no' ||
      singleCheckListItem.Answer.trim().toLowerCase() === 'fail'
    ) {
      answer = false
    }

    const formData = new FormData()
    formData.append('AuditId', masterId)
    formData.append('CheckListId', singleCheckListItem.ItemId)
    formData.append('ItemName', singleCheckListItem.ItemName)
    if (answer != null) {
      formData.append('Ans', answer)
    }
    formData.append('Description', singleCheckListItem.Remarks)
    formData.append('PMCDescription', singleCheckListItem.PMCDescription)
    formData.append('GroupId', singleCheckListItem.GroupId)
    formData.append('GroupName', singleCheckListItem.GroupName)
    formData.append('OprationPerformed', operationPerformed)
    formData.append('OprationByUserId', userId)

    if (singleCheckListItem?.ImagePath1?.length > 0) {
      const imageFilePath =
        Platform.OS === 'android'
          ? singleCheckListItem.ImagePath1
          : singleCheckListItem.ImagePath1.replace('file://', '')
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
        imageFilePath.length,
      )

      formData.append('AttachmentFile1', {
        uri: imageFilePath,
        type: mime.getType(imageFilePath), // 'image/jpg',
        name: imageFileName,
      })
    }

    if (singleCheckListItem?.ImagePath2?.length > 0) {
      const imageFilePath =
        Platform.OS === 'android'
          ? singleCheckListItem.ImagePath2
          : singleCheckListItem.ImagePath2.replace('file://', '')
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
        imageFilePath.length,
      )

      formData.append('AttachmentFile2', {
        uri: imageFilePath,
        type: mime.getType(imageFilePath), // 'image/jpg',
        name: imageFileName,
      })
    }

    if (singleCheckListItem?.ImagePath3?.length > 0) {
      const imageFilePath =
        Platform.OS === 'android'
          ? singleCheckListItem.ImagePath3
          : singleCheckListItem.ImagePath3.replace('file://', '')
      const imageFileName = imageFilePath.substring(
        imageFilePath.lastIndexOf('/') + 1,
        imageFilePath.length,
      )

      formData.append('AttachmentFile3', {
        uri: imageFilePath,
        type: mime.getType(imageFilePath), // 'image/jpg',
        name: imageFileName,
      })
    }

    let childApiResult = await AxiosRequest({
      url: '/PMCheck/SavePMCheckAuditCL',
      method: 'POST',
      headers: {'Content-Type': 'multipart/form-data'},
      data: formData,
    })
      .then(async response => {
        const returnData = {
          success: true,
          errorMessage: '',
          data: {},
        }

        if (response.status !== 200) {
          //Alert.alert('Error', 'Something Went Wrong At Server Side.');
          returnData.success = false
          returnData.errorMessage =
            'Something Went Wrong (Unable To Communicate With Server)'
          return returnData
        }
        if (response.data.status === false) {
          returnData.success = false
          returnData.errorMessage = 'Some Error Occurred At Server Side.'
          return returnData
        }
        returnData.data = response.data.data

        return returnData
      })
      .catch(errorDetails => {
        console.log('Error : ', JSON.stringify(errorDetails))
        //console.log('Error : ', errorDetails);
        return {
          success: false,
          errorMessage: errorDetails.message,
          data: {},
        }
      })

    console.log('CHILD SAVE : ', childApiResult)
  
  }



  if (masterId == '' || masterId == null || masterId == undefined) {
    return apiResult
  } else {
    let generatePDFResult = await AxiosRequest({
      url: `/PMCheck/PMCheckGeneratePDF?AuditId=${masterId}`,
      method: 'GET',
    })
      .then(async response => {
        const returnData = {
          success: true,
          errorMessage: '',
          data: {},
        }

        if (response.status !== 200) {
          //Alert.alert('Error', 'Something Went Wrong At Server Side.');
          returnData.success = false
          returnData.errorMessage =
            'Something Went Wrong (Unable To Communicate With Server)'
          return returnData
        }
        if (response.data.status === false) {
          returnData.success = false
          returnData.errorMessage = 'Some Error Occurred At Server Side.'
          return returnData
        }
        returnData.data = response.data.data
        return returnData
      })
      .catch(errorDetails => {
        console.log('Error [GENERATE WIR PDF] : ', JSON.stringify(errorDetails))
        return {
          success: false,
          errorMessage: errorDetails.message,
          data: {},
        }
      })
    //console.log('GENERATE PDF (', masterId, ') : ', generatePDFResult);

    return apiResult
  }
}
