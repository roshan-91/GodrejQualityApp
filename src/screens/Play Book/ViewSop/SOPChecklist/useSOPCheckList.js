import {useEffect, useState} from 'react'
import * as ViewSOPServices from '../../../../services/ViewSOP.services'
import {handleError, handleSuccess} from '../../../../utils/flashMsg'

export const useSOPChecklist = (route, navigation) => {
  const [checkListData, setCheckListData] = useState([])
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [formValues, setFormValues] = useState({
    Email: {
      value: '',
      isValid: true,
    },
  })
  const {itemData} = route.params

  const updateDataOnParent = itemData => {
    const newCheckList = [...checkListData]

    const index = newCheckList.findIndex(
      element => element.checklistId === itemData.checklistId,
    )

    if (index !== -1) {
      setCheckListData(prevData => {
        const updatedCheckList = [...prevData]
        updatedCheckList[index] = itemData
        return updatedCheckList
      })
    } else {
      console.log('====================================')
      console.log('QUESTION NOT FOUND AUDIT')
      console.log('====================================')
    }
  }

  const onTextChanged = (inputIdentifier, enteredValue) => {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: enteredValue,
          isValid: true,
        },
      }
    })
  }

  const getCheckListGroupSuggestion = async () => {
    setIsDataLoading(true)
    const res = await ViewSOPServices.GetCheckList(
      itemData.stageId,
      itemData.subStageId,
      itemData.categoryId,
      itemData.severityId,
      itemData.ctqId,
    )
    if (res.success) {
      setCheckListData(res.data)
    } else {
      handleError('Error', 'Something went wrong')
    }

    setIsDataLoading(false)
  }

  const handleSave = () => {
    handleSuccess('Success', 'Check List submitted.')
    navigation.goBack()
  }

  // Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails () {
      await getCheckListGroupSuggestion()
    }
    getAsyncDetails()
  }, [])

  return [
    isDataLoading,
    checkListData,
    itemData,
    handleSave,
    onTextChanged,

    updateDataOnParent,
  ]
}
