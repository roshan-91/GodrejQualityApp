import {Alert} from 'react-native';
import {useState, useEffect} from 'react';
import * as SqliteHelper from '../../../../utils/localStorage/sqlite.utils';
import * as AuditDownloader from '../../../../services/AuditDownload.service';
import * as SuggestionService from '../../../../services/Suggestion.service';
import * as DateTimeHelper from '../../../../utils/datetime.utils';
import Enums from '../../../../constants/Enums';
import {validate} from 'react-native-web/dist/cjs/exports/StyleSheet/validate';
import {validateString} from '../../../../utils/validator';

export default function useUpcomingAuditList(route, navigation) {
  const [auditDataList, setAuditDataList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [activityComboData, setActivityComboData] = useState([]);
  const [filterParams, setFilterParams] = useState('');
  const [filterData, setFilterData] = useState('');
  const [auditType, setAuditType] = useState(0);
  const [typeFilterList, setTypeFilterList] = useState([]);

  const listType = route.params.type;

  const handleAuditType = type => {
    setAuditType(type);

    if (type === 0) {
      setTypeFilterList(auditDataList);
    } else {
      const filtered = auditDataList.filter(
        item => item.AuditPlannerTypeId === type,
      );
      setTypeFilterList(filtered);
    }
  };

  const onEditPress = async itemData => {
    let historicData = undefined;
    /*
        if (itemData.OnlineDataId > 0) {
            const auditRequestResult = await getHistoricData(itemData.OnlineDataId);
            if (auditRequestResult.success === false) {
                Alert.alert(
                    'Audit Historic Data',
                    'Failed TO Download Audit Historic Details : ' + auditRequestResult.errorMessage
                );
                return;
            }
            historicData = auditRequestResult.auditData;
        }
        */
    navigation.navigate('AUDITNew', {
      auditData: {...itemData, HistoricData: historicData},
      type: listType,
    });
  };

  async function getHistoricData(auditData) {
    return await AuditDownloader.downloadHistoricalAuditData(auditData);
  }

  const onDeletePress = async itemData => {
    Alert.alert('Are your sure?', 'Are you sure you want to Delete ?', [
      {
        text: 'Yes',
        onPress: async () => {
          setIsDataLoading(true);
          await SqliteHelper.deleteAudit(itemData.Id)
            .then(async result => {
              //console.log(result);
              //await new Promise((resolve) => setTimeout(resolve, 1000));
            })
            .catch(error => {
              setError(error.toString());
            })
            .finally(() => {
              setIsDataLoading(false);
              getAuditListFromDatabase();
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
      getAuditListPlannerFromDatabase(filterData);
    } else {
      getAuditListPlannerFromDatabase();
    }
  };

  const filterList = filters => {
    setFilterData(filters);
    setFilterParams(filters.FilterStatus);
    getAuditListPlannerFromDatabase(filters);
  };

  function removeItemsAsPerFilter(filters, mainDataList) {
    if (filters === undefined) {
      return mainDataList;
    }

    let returnData = [];
    for (let index = 0; index < mainDataList.length; index++) {
      let _singleDataItem = mainDataList[index];
      let filterDateISO;
      if (validateString(filters.EntryDate)) {
        filterDateISO = DateTimeHelper.convertToISODate(filters.EntryDate);
        if (_singleDataItem?.EntryDate !== filterDateISO) {
          continue;
        }
      }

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

  const getAuditListPlannerFromDatabase = async filtersOffline => {
    setIsDataLoading(true);
    let dataList = [];
    let orderBy = 'ID DESC';

    await SqliteHelper.getAuditPlannerList('', orderBy)
      .then(async data => {
        let filteredList = removeItemsAsPerFilter(filtersOffline, data);

        setAuditDataList(filteredList);
        setTypeFilterList(filteredList);
      })
      .catch(error => {
        setError(error.toString());
      })
      .finally(() => {
        setIsDataLoading(false);
      });
  };

  useEffect(() => {
    async function getAuditData() {
      await getAuditListPlannerFromDatabase();
    }
    getAuditData();
  }, []);

  return [
    auditDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    filterList,
    activityComboData,
    filterParams,
    filterData,
    handleRefresh,
    auditType,
    handleAuditType,
    typeFilterList,
  ];
}
