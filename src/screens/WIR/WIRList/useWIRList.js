import { Alert } from 'react-native';
import { useState, useEffect } from 'react';
import * as SqliteHelper from './../../../utils/sqlite.utils';
import * as WirDownloader from './../../../services/WirDownload.service';
import Enums from './../../../constants/Enums';

export default function useWIRList(route, navigation) {
  const [wirDataList, setWirDataList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [filterParams, setFilterParams] = useState('');
  const [filterData, setFilterData] = useState(null); // Initialize with null
  const [pageCount, setPageCount] = useState(0);
  const [flatListEndLoader, setFlatListEndLoader] = useState(false);

  const { type } = route.params;
  const listType = type;
  let title = 'WIR List';

  const onEditPress = async itemData => {
    let historicData = undefined;

    navigation.navigate('WIRNew', {
      wirData: { ...itemData, HistoricData: historicData },
      type: listType,
    });
  };

  const onDeletePress = async itemData => {
    Alert.alert('Are you sure?', 'Are you sure you want to delete?', [
      {
        text: 'Yes',
        onPress: async () => {
          setIsDataLoading(true);
          try {
            await SqliteHelper.deleteWIR(itemData.Id);
          } catch (error) {
            setError(error.toString());
          } finally {
            setIsDataLoading(false);
            getWIRListFromDatabase();
          }
        },
      },
      { text: 'No' },
    ]);
  };

  const handleRefresh = () => {
    getWIRListFromDatabase(filterData);
  };

  const handleAtEndReach = () => {
    setFlatListEndLoader(true);
    setPageCount(prevPageCount => prevPageCount + 1);
  };

  const filterList = async filters => {
    setIsDataLoading(true);
    setFilterData(filters);
    setFilterParams(filters.FilterStatus);
    setWirDataList([]);
    setPageCount(0);
    await getWIRListFromDatabase(filters);
    setIsDataLoading(false);
  };

  const constructFilterString = filters => {
    const filterEntries = Object.entries(filters)
      .filter(([key, value]) => value > 0 && key !== 'FilterStatus');
    if (filterEntries.length === 0) return '';

    return filterEntries.map(([key, value]) => `${key} = ${value}`).join(' AND ');
  };

  const getWIRListFromDatabase = async (filtersOffline) => {
    if (wirDataList.length === 0 && pageCount === 0) {
      setIsDataLoading(true);
    }
  
    let filters = '';
    let orderBy = 'ID DESC';
  
    switch (listType) {
      case Enums.WIR_LIST_TYPE.OFFLINE_ENTRY:
        filters = `(ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.OFFLINE_ENTRY}' 
        OR (ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND RejectionSolved = 1)
        OR (ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected IN (0, 1)))`;
        break;
      case Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC:
        filters = `ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected NOT IN (0, 1)`;
        orderBy = 'IsRejected';
        title = 'Pending WIR List';
        break;
      case Enums.WIR_LIST_TYPE.REJECTED_CONTRACTOR:
        filters = `ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND NOT RejectionSolved = 1`;
        orderBy = 'OnlineDataId DESC';
        title = 'Rejected WIR List';
        break;
      case Enums.WIR_LIST_TYPE.QA_APPROVAL_PENDING:
        filters = `ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.QA_APPROVAL_PENDING}'`;
        orderBy = 'IsQAApproved';
        title = 'Approved WIR List';
        break;
      default:
        filters = ''; // Default filter if none of the cases match
        break;
    }
  
    const filterString = constructFilterString(filtersOffline);
    if (filterString) {
      filters = filters ? `${filters} AND (${filterString})` : filterString;
    }
  
    const limit = 10;
    const offset = limit * pageCount;
  
    try {

  
      const data = await SqliteHelper.getWirList(
        filters,
        orderBy,
        limit,
        offset,
        filtersOffline
      );
  
  
  
      // Remove duplicates
      const uniqueData = [...new Map([...wirDataList, ...data].map(item => [item.Id, item])).values()];
      setWirDataList(uniqueData);
  
    } catch (error) {
      setError(error.toString());
    } finally {
      setFlatListEndLoader(false);
      setIsDataLoading(false);
    }
  };
  

  useEffect(() => {
    getWIRListFromDatabase(filterData);
  }, [pageCount, filterData]);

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
  ];
}
