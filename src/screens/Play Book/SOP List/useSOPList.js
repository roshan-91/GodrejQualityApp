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
    // let dirs = ReactNativeBlobUtil.fs.dirs
    // ReactNativeBlobUtil.config({
    //   fileCache: true,
    //   appendExt: 'pdf',
    //   path: `${dirs.DocumentDir}/${fileName}`,
    //   addAndroidDownloads: {
    //     useDownloadManager: true,
    //     notification: true,
    //     title: fileName,
    //     description: 'File downloaded by download manager.',
    //     mime: 'application/pdf',
    //   },
    // })
    //   .fetch('GET', fileUrl)
    //   .then(res => {
    //     handleSuccess("Success" , "Pdf has been downloaded.")
    //     if (Platform.OS === 'ios') {
    //       const filePath = res.path()
    //       let options = {
    //         type: 'application/pdf',
    //         url: filePath,
    //         saveToFiles: true,
    //       }
    //       Share.open(options)
    //         .then(resp =>  handleSuccess("Success" , "Pdf has been downloaded."))
    //         .catch(err => console.log(err))
    //     }
    //   })
    //   .catch(err => console.log('BLOB ERROR -> ', err))
    navigation.navigate(RouteName.Pdf)
  }

  const handleCTQ = item => {
    navigation.navigate(RouteName.SOPCheckList, {itemData: item})
  }

  const handleSearch = query => {
    if (!query) {
      setFilteredData(data)
      return
    }

    const filtered = data.filter(item =>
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

    console.log('temp , ', tempData)
    if (tempData.success) {
      
      setData(tempData?.data?.items)
      setFilteredData(tempData?.data?.items)

      if (tempData.data == null) {
        handleError('Error', 'No Data Found.')
        setLoading(false)
        return
      }
    } else {
      handleError('Error', tempData.errorMessage)
    }

    const res = await ViewSOPServices.GetCTQList(
      formValues.Stage.value.Id,
      formValues.SubStage.value.Id,
      formValues.Category.value.Id,
    )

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
