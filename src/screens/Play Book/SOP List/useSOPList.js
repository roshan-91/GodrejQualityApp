import {useEffect, useState} from 'react'
import * as ViewSOPServices from '../../../services/ViewSOP.services'
import ReactNativeBlobUtil from 'react-native-blob-util'
import Share from 'react-native-share'
import {handleError, handleSuccess} from '../../../utils/flashMsg'
import Pdf from 'react-native-pdf'
import {RouteName} from '../../../constants/RouteName'

export default useSOPList = (navigation, route) => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [loading, setLoading] = useState(false)

  const {formValues} = route.params
  const fileUrl = 'https://api.printnode.com/static/test/pdf/multipage.pdf'
  const fileName = 'sopPdf'
  const handleDownloadPdf = () => {
    navigation.navigate(RouteName.Pdf, {pdfData: data?.sopList})
  }

  const handleCTQ = () => {
    let temp = {
      ctqId: data.playBookList[0].ctqId,
      stageId: data.playBookList[0].stageId,
      subStageId: data.playBookList[0].subStageId,
      categoryId: data.playBookList[0].categoryId,
      severityId: data.playBookList[0].severityId,
    }
    navigation.navigate(RouteName.SOPCheckList, {itemData: temp})
  }

  const handleSearch = query => {
    if (!query) {
      setFilteredData(data?.playBookList)
      return
    }

    const filtered = data?.playBookList?.filter(item =>
      item.ctq.toLowerCase().includes(query.toLowerCase()),
    )
    setFilteredData(filtered)
  }

  const getInitialComboSuggestions = async () => {
    setLoading(true)

    const tempData = await ViewSOPServices.LoadPlayBookList(
      formValues.Stage.value.Id,
      formValues.SubStage.value.Id,
      formValues.Category.value.Id,
    )

    if (tempData.success) {
      setData(tempData?.data?.items[0])
      setFilteredData(tempData?.data?.items[0].playBookList)

      if (tempData.data == null) {
        handleError('Error', 'No Data Found.')
        setLoading(false)
        return
      }
    } else {
      handleError('Error', tempData.errorMessage)
    }

    // const res = await ViewSOPServices.GetCTQList(
    //   formValues.Stage.value.Id,
    //   formValues.SubStage.value.Id,
    //   formValues.Category.value.Id,
    // )

    setLoading(false)
  }

  useEffect(() => {
    async function getAsyncDetails () {
      await getInitialComboSuggestions()
    }
    getAsyncDetails()
  }, [])

  return [
    data,
    handleSearch,
    filteredData,
    handleDownloadPdf,
    loading,
    handleCTQ,
    formValues,
  ]
}
