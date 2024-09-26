import {useEffect, useState} from 'react'
import * as ViewSOPServices from '../../../services/ViewSOP.services'
import {handleError, handleSuccess} from '../../../utils/flashMsg'
import {RouteName} from '../../../constants/RouteName'
import * as LocalStorage from '../../../store/LocalStorage'

export default useViewSop = (navigation, route) => {
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [error, setError] = useState('')

  const [stageComboData, setStageComboData] = useState([])
  const [subStageComboData, setSubStageComboData] = useState([])

  const [categoryComboData, setCategoryComboData] = useState([
    {title: 'Process', id: 1, selected: false},
    {title: 'Product', id: 2, selected: false},
    {title: 'Sequence Violation', id: 3, selected: false},
  ])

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

    navigation.navigate(RouteName.SOPList, {formValues: formValues})
  }

  const selectItem = itemData => {
    setStageComboData(prevData => {
      return prevData.map(item => {
        return {
          ...item,
          selected: item.id === itemData.id ? !item.selected : false,
        }
      })
    })

    setFormValues(curInputs => {
      return {
        ...curInputs,
        Stage: {
          value: {
            Id: itemData.id,
            Name: itemData.title,
          },
          isValid: true,
        },
        SubStage: {
          value: {
            Id: 0,
            Name: '',
          },
          isValid: true,
        },
      }
    })
  }

  const selectCategoryItem = itemData => {
    setCategoryComboData(prevData => {
      return prevData.map(item => {
        return {
          ...item,
          selected: item.id === itemData.id ? !item.selected : false,
        }
      })
    })

    setFormValues(curInputs => {
      return {
        ...curInputs,
        Category: {
          value: {
            Id: itemData.id,
            Name: itemData.title,
          },
          isValid: true,
        },
      }
    })
  }

  const getInitialComboSuggestions = async () => {
    setIsDataLoading(true)
    const tempData = await ViewSOPServices.LoadStage()

    let _stageData = []
    if (tempData.success) {
      tempData?.data?.items.forEach(element => {
        _stageData.push({
          id: element.stageId,
          title: element.stage.trim(),
          selected: false,
        })
      })
      if (tempData?.data?.items.length < 1 || tempData?.data == null) {
        handleError('Error', 'No data found in Stage')
      }
      setStageComboData(_stageData)
    } else {
      handleError('Error', tempData.errorMessage)
    }

    setIsDataLoading(false)
  }

  const getDependingComboSuggestions = async () => {
    if (formValues.Stage.value.Id == 0) {
      return
    }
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
  }

  useEffect(() => {
    async function getAsyncDetail () {
      await getDependingComboSuggestions()
    }
    getAsyncDetail()
  }, [formValues])

  useEffect(() => {
    async function getAsyncDetails () {
      await getInitialComboSuggestions()
    }
    getAsyncDetails()
  }, [])

  return [
    stageComboData,
    subStageComboData,
    categoryComboData,
    formValues,
    onItemSelected,
    handleSave,
    isDataLoading,
    selectItem,
    selectCategoryItem,
  ]
}
