import {useEffect, useState} from 'react'
import * as ViewSOPServices from '../../../services/ViewSOP.services'
import ReactNativeBlobUtil from 'react-native-blob-util'
import Share from 'react-native-share'
import { handleSuccess } from '../../../utils/flashMsg'

export default useSOPList = (navigation, route) => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])

  const routeParams = route.params.formValues
  const fileUrl = 'https://api.printnode.com/static/test/pdf/multipage.pdf'
  const fileName = 'sopPdf'
  const handleDownloadPdf = () => {
    let dirs = ReactNativeBlobUtil.fs.dirs
    ReactNativeBlobUtil.config({
      fileCache: true,
      appendExt: 'pdf',
      path: `${dirs.DocumentDir}/${fileName}`,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        title: fileName,
        description: 'File downloaded by download manager.',
        mime: 'application/pdf',
      },
    })
      .fetch('GET', fileUrl)
      .then(res => {
        handleSuccess("Success" , "Pdf has been downloaded.")
        if (Platform.OS === 'ios') {
          const filePath = res.path()
          let options = {
            type: 'application/pdf',
            url: filePath,
            saveToFiles: true,
          }
          Share.open(options)
            .then(resp =>  handleSuccess("Success" , "Pdf has been downloaded."))
            .catch(err => console.log(err))
        }
      })
      .catch(err => console.log('BLOB ERROR -> ', err))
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
    const tempData = await ViewSOPServices.LoadPlayBookList(
      routeParams.Stage.value.Id,
      routeParams.SubStage.value.Id,
      routeParams.Category.value.Id,
    )

    if (tempData.success) {
      setData(tempData?.data?.items)
      setFilteredData(tempData?.data?.items)

      if (tempData.data == null) {
        handleError('Error', 'No Data Found.')
        return
      }
    } else {
      handleError('Error', tempData.errorMessage)
    }
  }

  useEffect(() => {
    async function getAsyncDetails () {
      await getInitialComboSuggestions()
    }
    getAsyncDetails()
  }, [])

  return [data, handleSearch, filteredData, handleDownloadPdf]
}
