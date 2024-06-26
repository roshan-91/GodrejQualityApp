import {useEffect, useState} from 'react'
import * as ViewSOPServices from '../../../../services/ViewSOP.services'
import {handleError} from '../../../../utils/flashMsg'

export const useSOPChecklist = (route, navigation) => {
  const [checkListData, setCheckListData] = useState([])
  const [isDataLoading, setIsDataLoading] = useState(false)
  const {itemData  } = route.params

  const getCheckListGroupSuggestion = async () => {
    setIsDataLoading(true)
    const res = await ViewSOPServices.GetCheckList()
    if (res.success) {
 
      setCheckListData(res.data)
    } else { 
      handleError('Error', 'Something went wrong')
    }

    setIsDataLoading(false)
  }

  // Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails () {
      await getCheckListGroupSuggestion()
    }
    getAsyncDetails()
  }, [])

  return [isDataLoading , checkListData , itemData]
}
