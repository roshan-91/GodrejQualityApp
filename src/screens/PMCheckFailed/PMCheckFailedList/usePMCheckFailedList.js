import {Alert} from 'react-native';
import {useState} from 'react';
import * as SqliteHelper from '../../../utils/localStorage/sqlite.utils';
import {useEffect} from 'react';
import Enums from '../../../constants/Enums';
import * as PMCheckFailedDownload from '../../../services/PMCheckFailedDownload.service';
import * as SuggestionService from '../../../services/Suggestion.service';
import * as DateTimeHelper from '../../../utils/datetime.utils';

export default function usePMCheckFailedList(route, navigation) {
  const [ncDataList, setNcDataList] = useState([]);
  const [originalNcDataList, setOriginalNcDataList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [activityComboData, setActivityComboData] = useState([]);
  const [filterParams, setFilterParams] = useState('');
  const [filterData, setFilterData] = useState('');
  const [qHourList, setQHourList] = useState([
    {id: 1, title: 'PM', isSelected: false},
    {id: 2, title: 'CH/ROH', isSelected: false},
    {id: 3, title: 'OH', isSelected: false},
    {id: 4, title: 'ARCHITECT', isSelected: false},
    {id: 5, title: 'CC', isSelected: false},
    {id: 6, title: 'PD', isSelected: false},
    {id: 7, title: 'RH', isSelected: false},
    {id: 8, title: 'ZCEO', isSelected: false},
    {id: 9, title: 'AUDIT', isSelected: false},
    {id: 10, title: 'SNAG AUDIT', isSelected: false},
  ]);

  const listType = route.params.type;

  const toggleSelection = id => {
    setQHourList(prevList =>
      prevList.map(item => {
        if (item.id === id) {
          return {...item, isSelected: !item.isSelected};
        }
        return item;
      }),
    );
  };

  const handleFilterAndSearch = (searchText = '') => {
    const selectedFilters = qHourList
      .filter(item => item.isSelected)
      .map(item => item.id);

    let filteredData = originalNcDataList;

    // Apply category filtering if any category is selected
    if (selectedFilters.length > 0) {
      filteredData = filteredData.filter(item =>
        selectedFilters.includes(+item.Category),
      );
    }

    // Apply search filtering if search text is not empty
    if (searchText.trim()) {
      filteredData = filteredData.filter(
        item =>
          item.OnlineDataId &&
          item.OnlineDataId.toString()
            .toLowerCase()
            .includes(searchText.toLowerCase()),
      );
    }

    setNcDataList(filteredData);
  };

  const onEditPress = async itemData => {
    let historicData = undefined;
    /*if (itemData.OnlineDataId > 0) {
            const ncRequestResult = await getHistoricData(itemData.OnlineDataId);
            if (ncRequestResult.success === false) {
                Alert.alert('NC Historic Data', 'Failed TO Download NC Historic Details : ' + ncRequestResult.errorMessage);
                return;
            }
            historicData = ncRequestResult.ncData;
        }*/

    navigation.navigate('PMCheckFailedNew', {
      ncData: {...itemData, HistoricData: historicData},
      type: listType,
    });
  };

  async function getHistoricData(ncId) {
    return await PMCheckFailedDownload.downloadHistoricalPMCheckFailData(ncId);
  }

  const onAddRemarksPress = async itemData => {
    /*const ncRequestResult = await getHistoricData(itemData.OnlineDataId);
        if (ncRequestResult.success === false) {
            Alert.alert('NC Historic Data', 'Failed TO Download NC Historic Details : ' + ncRequestResult.errorMessage);
            return;
        }*/
    // navigation.navigate('NCRemarks', { ncData: { ...itemData, HistoricData: ncRequestResult.ncData }, type: listType });
    navigation.navigate('PMCheckFailedRemarks', {
      ncData: {...itemData, HistoricData: undefined},
      type: listType,
    });
  };

  const onDeletePress = async itemData => {
    Alert.alert('Are your sure?', 'Are you sure you want to Delete ?', [
      {
        text: 'Yes',
        onPress: async () => {
          setIsDataLoading(true);
          await SqliteHelper.deletePmcheckFailed(itemData.Id)
            .then(async result => {
              //console.log(result);
              //await new Promise((resolve) => setTimeout(resolve, 1000));
            })
            .catch(error => {
              setError(error.toString());
            })
            .finally(() => {
              setIsDataLoading(false);
              getPMCheckFailedListFromDatabase();
            });
        },
      },
      {
        text: 'No',
      },
    ]);
  };
  const handleRefresh = () => {
    if (filterData) {
      getPMCheckFailedListFromDatabase(filterData);
    } else {
      getPMCheckFailedListFromDatabase();
    }
  };

  const filterList = filters => {
    setFilterData(filters);
    setFilterParams(filters.FilterStatus);
    getPMCheckFailedListFromDatabase(filters);
  };

  function removeItemsAsPerFilter(filters, mainDataList) {
    if (filters === undefined) {
      return mainDataList;
    }

    let returnData = [];
    for (let index = 0; index < mainDataList.length; index++) {
      let _singleDataItem = mainDataList[index];
      if (
        filters.ProjectId > 0 &&
        _singleDataItem.ProjectID != filters.ProjectId
      ) {
        continue;
      }
      if (filters.PhaseId > 0 && _singleDataItem.PhaseId != filters.PhaseId) {
        continue;
      }
      if (filters.TowerId > 0 && _singleDataItem.TowerId != filters.TowerId) {
        continue;
      }
      if (filters.FloorId > 0 && _singleDataItem.FloorId != filters.FloorId) {
        continue;
      }
      if (filters.FlatId > 0 && _singleDataItem.FlatId != filters.FlatId) {
        continue;
      }
      if (
        filters.ContractorId > 0 &&
        _singleDataItem.ContractorId != filters.ContractorId
      ) {
        continue;
      }
      if (
        filters.ActivityId > 0 &&
        _singleDataItem.ActivityId != filters.ActivityId
      ) {
        continue;
      }
      returnData.push(_singleDataItem);
    }
    return returnData;
  }

  const getPMCheckFailedListFromDatabase = async filtersOffline => {
    setIsDataLoading(true);

    let filters = '';
    let orderBy = 'OnlineDataId DESC';
    if (listType === Enums.PMCHECKFAIL_LIST_TYPE.OFFLINE_ENTRY) {
      filters = ` (ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = 1 
        OR 
        ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND ReFixed = 1
       OR 
       ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_PMC}' AND FinalStatus IN (0, 1)


      )`;
    }
    if (listType === Enums.PMCHECKFAIL_LIST_TYPE.PENDING_ENTRY_CONTRACTOR) {
      filters = ` ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}'  AND ReFixed = 0 `;
      // orderBy = "OnlineDataId DESC";
    }
    if (listType === Enums.PMCHECKFAIL_LIST_TYPE.PENDING_VERIFICATION_PMC) {
      filters = ` ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.DOWNLOADED_PMC}'AND FinalStatus NOT IN (0, 1) `;
      // orderBy = "FinalStatus";
    }
    if (listType === Enums.PMCHECKFAIL_LIST_TYPE.REJECTED_CONTRACTOR) {
      filters = ` ENTRY_TYPE = '${Enums.PMCHECKFAIL_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = 0 `;
      // orderBy = "ReFixed";
    }

    await SqliteHelper.getPmcheckFailedList(filters, orderBy)
      .then(async data => {
        //await new Promise((resolve) => setTimeout(resolve, 1000));
        //setNcDataList(data);

        let filteredList = removeItemsAsPerFilter(filtersOffline, data);

        setNcDataList(filteredList);
        setOriginalNcDataList(filteredList);
      })
      .catch(error => {
        setError(error.toString());
      })
      .finally(() => {
        setIsDataLoading(false);
      });
  };

  useEffect(() => {
    async function getPMCheckFailedData() {
      await getPMCheckFailedListFromDatabase();
      setActivityComboData(
        await SuggestionService.GetActivitySuggestionForPMCheck(),
      );
    }
    getPMCheckFailedData();
  }, []);

  return [
    ncDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    onAddRemarksPress,
    filterList,
    activityComboData,
    filterParams,
    filterData,
    handleRefresh,
    qHourList,
    setQHourList,

    toggleSelection,

    handleFilterAndSearch,
  ];
}
