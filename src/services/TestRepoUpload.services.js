import {GetData} from '../store/LocalStorage'
import AxiosRequest from '../utils/axios.utils'

import mime from 'mime'
export const uploadTestRepoList = async (data, sessionId) => {
  const sessionData = await GetData('session')
  const formData = new FormData()
  console.log('=========data', data)

  formData.append('MaterialId', data.MaterialId)
  formData.append('BrandName', data.BrandName)
  formData.append('IsBrandApproved', data.BrandApprovedId == 0 ? true : false)
  formData.append('TestType', data.TestTypeId)
  formData.append('TestName', data.TestTypeName)
  formData.append('TestValue', data.TestValue)
  formData.append('Result', data.TestResult)
  formData.append('ProcurementBy', data.ProcurmentName)
  formData.append('ContractorName', data.Contractor)
  formData.append('WorkOrder', data.WorkOrder)
  formData.append('userId', sessionId.UserId)

  formData.append('ProjectId', data.ProjectId)
  formData.append('MaterialClass', data.MaterialClass)
  formData.append('Grade', data.Grade)
  formData.append('Quantity', data.Quantity)


  formData.append('Supplier', data.SupplierName)

  // formData.append("ProjectId",

  formData.append('userId', sessionData.UserId)

  await data.TestResult.forEach((result, index) => {
    formData.append(`testNames[${index}].TestRepositoryId`, result.Id)

    formData.append(`testNames[${index}].Name`, result.TestName)
    formData.append(`testNames[${index}].Remark`, result.TestRemark)
    formData.append(`testNames[${index}].Result`, result.TestResult)
    formData.append(`testNames[${index}].Value`, result.TestValue)
  })

  // AttachmentPath

  if (data?.Attachment?.length > 0) {
    const imageFilePath =
      Platform.OS === 'android'
        ? data.Attachment
        : data.Attachment.replace('file://', '')
    const imageFileName = imageFilePath.substring(
      imageFilePath.lastIndexOf('/') + 1,
      imageFilePath.length,
    )

    formData.append('AttachmentZip', {
      uri: imageFilePath,
      type: mime.getType(imageFilePath), // 'image/jpg',
      name: imageFileName,
    })
  }
  const temp = []
  const multipleImg = data.MultipleImage.split(', ')
  multipleImg.forEach((filePath, index) => {
    const imageFilePath =
      Platform.OS === 'android' ? filePath : filePath.replace('file://', '')
    const imageFileName = imageFilePath.substring(
      imageFilePath.lastIndexOf('/') + 1,
    )
    const fileObject = {
      uri: imageFilePath,
      type: mime.getType(imageFilePath), // 'image/jpg',
      name: imageFileName,
    }

    temp.push(fileObject)
  })

  formData.append('Images1', temp)

  if (data?.Camera?.length > 0) {
    const imageFilePath =
      Platform.OS === 'android'
        ? data.Camera
        : data.Camera.replace('file://', '')
    const imageFileName = imageFilePath.substring(
      imageFilePath.lastIndexOf('/') + 1,
      imageFilePath.length,
    )

    formData.append('Images2', {
      uri: imageFilePath,
      type: mime.getType(imageFilePath), // 'image/jpg',
      name: imageFileName,
    })
  }
  console.log('================', formData)

  return AxiosRequest({
    url: `/TestRepository/Save`,
    method: 'POST',
    headers: {'Content-Type': 'multipart/form-data'},
    data: formData,
  })
    .then(response => {
      const returnData = {
        success: true,
        errorMessage: '',
        geoFenceData: {},
      }

      if (response.status !== 200) {
        returnData.success = false
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)'
        return returnData
      }
      if (response.data.status === false) {
        returnData.success = false
        returnData.errorMessage =
          'Something Went Wrong (No Data Received From Server)'
        return returnData
      }

      returnData.geoFenceData = response.data.data
      console.log('==================', returnData)

      return returnData
    })

    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
        geoFenceData: {},
      }
    })
}
