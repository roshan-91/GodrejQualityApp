import {useSelector} from 'react-redux'
import {mobileDbData} from '../../constants/Dashboard.data'
import * as DownloaderService from '../../services/Downloader.service'
import { useEffect, useState } from 'react'

export const useDashboard = (route, navigation) => {
  const SessionData = useSelector(state => state.Session)
  const [isDataLoading , setIsDataLoading] = useState(false)


  

  const syncAllData = async ()=>{
    setIsDataLoading(true)
    await DownloaderService.DownloadWIRData()
    await DownloaderService.DownloadAuditData()
    await DownloaderService.DownloadSnaggingData()
    await DownloaderService.DownloadPMCheckFailedData()
    setIsDataLoading(false)


  }
  const onPress = itemData => {
    if (itemData?.Path?.length > 1) {
      let typeDetails = 0
      if (itemData?.AdditionalData) {
        typeDetails = itemData.AdditionalData
      }

      navigation.navigate(itemData.Path, {
        type: typeDetails,
        title: itemData.Title,
      })
    }
  }

  return [mobileDbData, SessionData, onPress , syncAllData , isDataLoading]
}
