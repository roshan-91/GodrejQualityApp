import {useEffect, useState} from 'react'
import * as ViewSOPServices from '../../../../services/ViewSOP.services'
import {handleError, handleSuccess} from '../../../../utils/flashMsg'

export const useSOPChecklist = (route, navigation) => {
  const [checkListData, setCheckListData] = useState([])
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [formValues , setFormValues]=useState({
    Email:{
      value:'',
      isValid:true
    }
  })
  const {itemData  } = route.params
  console.log(formValues)


  const  onTextChanged=(  inputIdentifier, enteredValue)=> {
    setFormValues((curInputs) => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: enteredValue,
          isValid: true,
        },
      };
    });
  }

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

  const handleSave = ()=>{
    if(formValues.Email.value !== ''){
      handleSuccess("Success", "Check List submitted.")
    navigation.goBack()

    }else{
      handleError("Error", "Please Enter Your Email.")
    }    
  }

  // Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails () {
      await getCheckListGroupSuggestion()
    }
    getAsyncDetails()
  }, [])

  return [isDataLoading , checkListData , itemData , handleSave , onTextChanged]
}
