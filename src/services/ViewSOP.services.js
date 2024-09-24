import AxiosRequest from '../utils/axios.utils'

export const LoadStage = async userId => {
  return AxiosRequest({
    url: '/PlayBook/GetStageList',
    method: 'GET',
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: [],
      }

      if (response.status !== 200) {
        returnData.success = false
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)'
        return returnData
      }
      if (response.data.status === false) {
        returnData.success = false
        returnData.errorMessage = response.data.message
        return returnData
      }

      returnData.data = response.data.data

      return returnData
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
      }
    })
}

export const LoadSubStage = async stageId => {
  return AxiosRequest({
    url: '/PlayBook/GetSubStageList',
    method: 'GET',
    params: {stageId: stageId},
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: [],
      }

      if (response.status !== 200) {
        returnData.success = false
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)'
        return returnData
      }
      if (response.data.status === false) {
        returnData.success = false
        returnData.errorMessage = response.data.message
        return returnData
      }

      returnData.data = response.data.data

      return returnData
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
      }
    })
}

export const LoadPlayBookList = async (stageId, subStageId, categoryId) => {
  return AxiosRequest({
    url: 'PlayBook/PlayBookList',
    method: 'GET',
    params: {stageId: stageId, subStageId: subStageId, categoryId: categoryId},
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: [],
      }

      if (response.status !== 200) {
        returnData.success = false
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)'
        return returnData
      }
      if (response.data.status === false) {
        returnData.success = false
        returnData.errorMessage = response.data.message
        return returnData
      }

      returnData.data = response.data.data

      return returnData
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
      }
    })
}

export const GetCTQList = async (stageId, subStageId, categoryId) => {
  return AxiosRequest({
    url: 'PlayBook/GetCtqList',
    method: 'GET',
    params: {stageId: stageId, subStageId: subStageId, categoryId: categoryId},
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: [],
      }

      if (response.status !== 200) {
        returnData.success = false
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)'
        return returnData
      }
      if (response.data.status === false) {
        returnData.success = false
        returnData.errorMessage = response.data.message
        return returnData
      }

      returnData.data = response.data.data

      return returnData
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
      }
    })
}

export const GetCheckList = async (
  stageId,
  subStageId,
  categoryId,
  severityId,
  ctqId,
) => {
  return AxiosRequest({
    url: 'PlayBook/GetPlayBookChecklist',
    method: 'GET',
    params: {
      stageId: stageId,
      subStageId: subStageId,
      categoryId: categoryId,
      severityId: severityId,
      ctqId: ctqId,
    },
  })
    .then(async response => {
      const returnData = {
        success: true,
        errorMessage: '',
        data: [],
      }

      if (response.status !== 200) {
        returnData.success = false
        returnData.errorMessage =
          'Something Went Wrong (Unable To Communicate With Server)'
        return returnData
      }
      if (response.data.status === false) {
        returnData.success = false
        returnData.errorMessage = response.data.message
        return returnData
      }

      returnData.data = response.data.data

      return returnData
    })
    .catch(error => {
      return {
        success: false,
        errorMessage: error.message,
      }
    })
}
