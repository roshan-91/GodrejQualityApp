import {useSelector} from 'react-redux'
import {
  mobileDbData,
  DashboardData,
  RejectedData,
  draftItems,

} from '../../constants/Dashboard.data'
import * as DownloaderService from '../../services/Downloader.service'
import * as UploaderService from '../../services/Uploader.service'
import {useCallback, useEffect, useState} from 'react'
import * as SqliteHelper from '../../utils/sqlite.utils'

export const useDashboard = (route, navigation) => {
  const SessionData = useSelector(state => state.Session)
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [dataList, setDataList] = useState([])
  const [rejectedList , setRejectedList]= useState([])
  const [draftList , setDraftList]= useState([])
  const [render , setRender]= useState(false)

  const getCountForItem = async (item) => {
    if (item.FunctionName !== undefined) {
      const count = await SqliteHelper.GetListCount(item.FunctionName);


   
    

     
      return count
    }
    return 0;
  };



  const fetchData = useCallback(async () => {
    try {
      setIsDataLoading(true)

      const filteredData = await Promise.all(
        DashboardData.filter(item => item.Access.includes(SessionData.Category))
          .map(async item => {
            const count = await getCountForItem(item)
        
            return { ...item, count:count?.count , workDoneCount:count?.workDoneCount  }
          })
      )

      setDataList(filteredData)



      const filteredRejectedData = await Promise.all(
        RejectedData.filter(item => item.Access.includes(SessionData.Category))
          .map(async item => {
            const count = await getCountForItem(item)
        
    

            return { ...item, count:count?.count , workDoneCount:count?.workDoneCount }
          })
      )

      setRejectedList(filteredRejectedData)

      const filteredDraftData = await Promise.all(
        draftItems.filter(item => item.Access.includes(SessionData.Category))
          .map(async item => {
            let count = await getCountForItem(item)
            

         
            return { ...item, count:count==false?0:count }
          })
      )

      setDraftList(filteredDraftData)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsDataLoading(false)
    }
  }, [SessionData.Category, DashboardData, RejectedData, draftItems])






  
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchData);
    return () => {
      unsubscribe();
    };
  }, [navigation, fetchData]);

  useEffect(()=>{
    fetchData()

  },[render])
  


  const syncAllData = async () => {
    try {
      setIsDataLoading(true)
      // Example: Download data services sequentially
      await DownloaderService.DownloadWIRData()
      await DownloaderService.DownloadNCData()
      await DownloaderService.DownloadAuditData()
      await DownloaderService.DownloadSnaggingData()
      await DownloaderService.DownloadPMCheckFailedData()
      setRender(!render)
    } catch (error) {
   
      console.error('Error syncing data:', error)
    } finally {
      setIsDataLoading(false)
    }
  }


  const uploadDraftData = async () => {
    try {
      setIsDataLoading(true)
      await UploaderService.UploadTestRepo(SessionData);
      await UploaderService.UploadNCData(SessionData);
      await UploaderService.UploadWIRData(SessionData);
      await UploaderService.UploadAuditData(SessionData);
      await UploaderService.UploadSnaggingData(SessionData);
      await UploaderService.UploadPMCheckData(SessionData);
      await UploaderService.UploadCCCheckData(SessionData);
      await UploaderService.UploadPDCheckData(SessionData);
      await UploaderService.UploadRHCheckData(SessionData);
      await UploaderService.UploadZCEOCheckData(SessionData);
      await UploaderService.UploadArchitectQHourData(SessionData);
      await UploaderService.UploadOHCheckData(SessionData);
      await UploaderService.UploadCHCheckData(SessionData);
      await UploaderService.UploadPMCheckFailedData(SessionData);
      await UploaderService.UploadGeoFenceData(SessionData);
      setRender(!render)
    } catch (error) {
      console.error('Error uploading draft data:', error);
    } finally {
      setIsDataLoading(false)
    }
  };
  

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

  // Return necessary data and functions from the hook
  return [dataList, SessionData, onPress, syncAllData, isDataLoading, dataList , rejectedList ,draftList , uploadDraftData]
}
