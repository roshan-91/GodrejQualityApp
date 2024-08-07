import {Alert} from 'react-native'
import {useState, useEffect} from 'react'
import * as SqliteHelper from './../../../utils/sqlite.utils'
import * as WirDownloader from './../../../services/WirDownload.service'
import * as DateTimeHelper from './../../../utils/datetime.utils'
import Enums from './../../../constants/Enums'
import {handleError} from '../../../utils/flashMsg'

export default function useWIRList (route, navigation) {
  const [wirDataList, setWirDataList] = useState([])
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [error, setError] = useState('')
  const [filterParams, setFilterParams] = useState('')
  const [filterData, setFilterData] = useState('')
  const [pageCount, setPageCount] = useState(0)
  const [flatListEndLoader, setFlatListEndLoader] = useState(false)

  const {type} = route.params
  const listType = type
  let title = 'WIR List'

  const onEditPress = async itemData => {
    let historicData = undefined
    /*if (itemData.OnlineDataId > 0) {
            const wirRequestResult = await getHistoricData(itemData.OnlineDataId);
            if (wirRequestResult.success === false) {
                Alert.alert('WIR Historic Data', 'Failed TO Download WIR Historic Details : ' + wirRequestResult.errorMessage);
                return;
            }
            historicData = wirRequestResult.wirData;
        }*/

    navigation.navigate('WIRNew', {
      wirData: {...itemData, HistoricData: historicData},
      type: listType,
    })
  }

  async function getHistoricData (wirId) {
    return await WirDownloader.downloadHistoricalWIRData(wirId)
  }

  const onDeletePress = async itemData => {
    Alert.alert('Are your sure?', 'Are you sure you want to Delete ?', [
      {
        text: 'Yes',
        onPress: async () => {
          setIsDataLoading(true)
          await SqliteHelper.deleteWIR(itemData.Id)
            .then(async result => {
              //console.log(result);
              //await new Promise((resolve) => setTimeout(resolve, 1000));
            })
            .catch(error => {
              setError(error.toString())
            })
            .finally(() => {
              setIsDataLoading(false)
              getWIRListFromDatabase()
            })
        },
      },
      {
        text: 'No',
      },
    ])
  }

  const handleRefresh = () => {
    if (filterData) {
      getWIRListFromDatabase(filterData)
    } else {
      getWIRListFromDatabase()
    }
  }
  const handleAtEndReach = () => {
    setFlatListEndLoader(true)
    setPageCount(pageCount + 1)
  }

  const filterList = filters => {
    setFilterData(filters)
    setFilterParams(filters.FilterStatus)
    getWIRListFromDatabase(filters)
  }

  function removeItemsAsPerFilter (filters, mainDataList) {
    // console.log(mainDataList[0].OnlineDataId)
    if (filters === undefined) {
      return mainDataList
    }

    let returnData = []
    for (let index = 0; index < mainDataList.length; index++) {
      let _singleDataItem = mainDataList[index]
      if (
        filters.ProjectId > 0 &&
        _singleDataItem.ProjectID != filters.ProjectId
      ) {
        continue
      }
      if (filters.PhaseId > 0 && _singleDataItem.PhaseId != filters.PhaseId) {
        continue
      }
      if (filters.TowerId > 0 && _singleDataItem.TowerId != filters.TowerId) {
        continue
      }
      if (filters.FloorId > 0 && _singleDataItem.FloorId != filters.FloorId) {
        continue
      }
      if (filters.FlatId > 0 && _singleDataItem.FlatId != filters.FlatId) {
        continue
      }
      if (
        filters.ContractorId > 0 &&
        _singleDataItem.ContractorId != filters.ContractorId
      ) {
        continue
      }
      if (
        filters.ActivityId > 0 &&
        _singleDataItem.ActivityId != filters.ActivityId
      ) {
        continue
      }
      returnData.push(_singleDataItem)
    }
    return returnData
  }

  const getWIRListFromDatabase = async filtersOffline => {
    if(wirDataList.length == 0){
      setIsDataLoading(true)

    }
   
    let filters
    if (listType == Enums.WIR_LIST_TYPE.OFFLINE_ENTRY) {
      filters = `(ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.OFFLINE_ENTRY}' 
    OR 
    (ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND RejectionSolved = 1)
    OR 
    (ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected IN (0, 1))
  )`
    }

    let orderBy = 'ID DESC'
    let title = 'Draft WIR'

    if (listType === Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC) {
      filters = `ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected NOT IN (0, 1)`
      orderBy = 'IsRejected'
      title = 'Pending WIR List'
    }
    if (listType === Enums.WIR_LIST_TYPE.REJECTED_CONTRACTOR) {
      filters = `ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND NOT RejectionSolved = 1`
      orderBy = 'OnlineDataId DESC'
      title = 'Rejected WIR List'
    }
    if (listType === Enums.WIR_LIST_TYPE.QA_APPROVAL_PENDING) {
      filters = `ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.QA_APPROVAL_PENDING}'`
      orderBy = 'IsQAApproved'
      title = 'Approved WIR List'
    }

    let limit = 10
    let offset = limit * pageCount


    try {
      const data = await SqliteHelper.getWirList(
        filters,
        orderBy,
        limit, offset
      
      )

      let filteredList = removeItemsAsPerFilter(filtersOffline, data)
      setWirDataList([...wirDataList, ...filteredList])

      // setWirDataList(prevData => {
      //   const existingDataIds = new Set(
      //     prevData.map(item =>
      //       item.OnlineDataId > 0 ? item.OnlineDataId : item.Id,
      //     ),
      //   )
      //   const uniqueFilteredList = filteredList.filter(
      //     item =>
      //       !existingDataIds.has(
      //         item.OnlineDataId > 0 ? item.OnlineDataId : item.Id,
      //       ),
      //   )
      //   return [...prevData, ...uniqueFilteredList]
      // })
    } catch (error) {
      setError(error.toString())
    } finally {
      setFlatListEndLoader(false)
      setIsDataLoading(false)
    }
  }

  useEffect(() => {
    async function getWirData () {
      await getWIRListFromDatabase()
    }
    getWirData()
  }, [pageCount])

  return [
    wirDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    filterList,
    filterParams,
    filterData,
    handleRefresh,
    title,
    pageCount,
    setPageCount,
    flatListEndLoader,
    setFlatListEndLoader
  ]
}
