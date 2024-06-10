import {useEffect, useState} from 'react'
import * as ViewSOPServices from '../../../services/ViewSOP.services'
import {handleError, handleSuccess} from '../../../utils/flashMsg'
import { RouteName } from '../../../constants/RouteName'

export default useViewSop = (navigation , route) => {
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [error, setError] = useState('')

  //  To Store All The Combo Suggestion Data
  const [stageComboData, setStageComboData] = useState([])
  const [subStageComboData, setSubStageComboData] = useState([])
  const [categoryComboData, setCategoryComboData] = useState([])
  const [locationData, setLocationData] = useState('')
  const [videoData, setVideoData] = useState([])

  let defaultValues
  const [formValues, setFormValues] = useState({
    Id: defaultValues?.Id || 0,
    ...defaultValues,

    Stage: {
      value: {
        Id: defaultValues?.StageID || 0,
        Name: defaultValues?.StageName || '',
      },
      isValid: true,
    },
    SubStage: {
      value: {
        Id: defaultValues?.SubStageId || 0,
        Name: defaultValues?.SubStageName || '',
      },
      isValid: true,
    },
    Category: {
      value: {
        Id: defaultValues?.CategoryId || 0,
        Name: defaultValues?.CategoryName || '',
      },
      isValid: true,
    },
  })

  async function onItemSelected (inputIdentifier, enteredValue) {
    console.log(inputIdentifier)
    setFormValues(curInputs => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: {
            Id: enteredValue ? enteredValue.id : '',
            Name: enteredValue ? enteredValue.title : '',
          },
          isValid: true,
        },
      }
    })

    // reset other inputs
    if (inputIdentifier == 'Stage') {
      console.log('Stage So SubStage Reset.')
      setFormValues(curInputs => {
        return {
          ...curInputs,
          SubStage: {
            value: {
              Id: 0,
              Name: '',
            },
            isValid: false,
          },
        }
      })
      inputIdentifier = 'SubStage'
    }

   
  }

  const downloadFile = async () => {
    console.log('s')
  }



  const handleSave = async () => {
    const stageIsValid = formValues.Stage.value.Name.trim().length > 1
    const subStageValid = formValues.SubStage.value.Name.trim().length > 1
    const catValid = formValues.Category.value.Name.trim().length > 1

    if (!stageIsValid || !subStageValid || !catValid) {
      setFormValues(curInputs => {
        return {
          ...curInputs,
          Stage: {
            value: curInputs.Stage.value,
            isValid: stageIsValid,
          },
          SubStage: {
            value: curInputs.SubStage.value,
            isValid: subStageValid,
          },
          Category: {
            value: curInputs.Category.value,
            isValid: catValid,
          },
        }
      })
      return
    }
   

    navigation.navigate(RouteName.SOPList ,{formValues:formValues})

   
  
  
  }

  const getInitialComboSuggestions = async () => {
    const tempData = await ViewSOPServices.LoadStage()
    let _stageData = []
    if (tempData.success) {
      tempData?.data?.items.forEach(element => {
        _stageData.push({
          id: element.stageId,
          title: element.stage.trim(),
        })
      })
      if (tempData?.data?.items.length < 1) {
        handleError('Error', 'No data found.')
      }
      setStageComboData(_stageData)
    } else {
      handleError('Error', tempData.errorMessage)
    }
  }

  const getDependingComboSuggestions = async () => {
    const tempData = await ViewSOPServices.LoadSubStage(
      formValues.Stage.value.Id,
    )
    let _stageData = []
    if (tempData.success) {
      tempData?.data?.items.forEach(element => {
        _stageData.push({
          id: element.subStageId,
          title: element?.subStage.trim(),
        })
      })
    }
    setSubStageComboData(_stageData)
    setCategoryComboData([
      {title: 'Process', id: 1},
      {title: 'Product', id: 2},
      {title: 'Sequence Violation', id: 3},
    ])
  }

  useEffect(() => {
    async function getAsyncDetails () {
      await getDependingComboSuggestions()
    }
    getAsyncDetails()
  }, [formValues.Stage])

  useEffect(() => {
    async function getAsyncDetails () {
      await getInitialComboSuggestions()
    }
    getAsyncDetails()
  }, [])

  return [
    isDataLoading,
    error,
    stageComboData,
    subStageComboData,
    categoryComboData,
    locationData,
    formValues,
    onItemSelected,
    handleSave,
    videoData,

  ]
}
