import {Alert} from 'react-native';
import {useState, useEffect} from 'react';
import * as SqliteHelper from '../../../utils/localStorage/sqlite.utils';
import * as DateTimeHelper from '../../../utils/datetime.utils';
import * as SnaggingDownloader from '../../../services/SnaggingDownload.service';
import * as SuggestionService from '../../../services/Suggestion.service';
import Enums from '../../../constants/Enums';
import * as DownloaderService from '../../../services/Downloader.service';
import {openDatabase} from 'react-native-sqlite-storage';

var database = openDatabase('primary_v29.db');

export default function useSnaggingList(route, navigation) {
  const [snaggingDataList, setSnaggingDataList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [activityComboData, setActivityComboData] = useState([]);
  const [filterParams, setFilterParams] = useState('');
  const [filterData, setFilterData] = useState('');
  const [render, serRender] = useState(false);
  const [formValues, setFormValues] = useState({
    startD: '',
    endD: '',
  });
  const [dateValidationModal, setDateValidationModal] = useState(false);

  const listType = route.params.type;

  const handleDate = e => {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        startD: e,
      };
    });
  };
  const handleEndDates = e => {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        endD: e,
      };
    });
  };

  const handleClear = () => {
    setFormValues(curInputs => {
      return {
        ...curInputs,
        endD: '',
        startD: '',
      };
    });
  };

  const deleteOldData = async () => {
    let filters = '';
    let orderBy = '';

    if (listType === Enums.SNAGGING_LIST_TYPE.DOWNLOADED_CONTRACTOR) {
      filters = `ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND NOT ReFixed = 1`;
      orderBy = 'RootCause';
    } else if (listType === Enums.SNAGGING_LIST_TYPE.PENDING_VERIFICATION_PMC) {
      filters = `ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_PMC}'`;
      orderBy = 'ID DESC';
    } else if (listType === Enums.SNAGGING_LIST_TYPE.REJECTED_CONTRACTOR) {
      filters = `ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND NOT ReFixed = 1`;
      orderBy = 'ID DESC';
    }

    const query = `DELETE FROM Snagging_Master WHERE Id > 0 ${
      filters ? 'AND ' + filters : ''
    }`;

    new Promise((resolve, reject) => {
      database.transaction(tx => {
        tx.executeSql(
          query,
          [],
          (_, result) => {
            console.log('Cleared Snagging_Master Table');
            resolve(result);
          },
          (_, error) => {
            console.log('ERR - Snagging_Master Clear Table', error);
            reject(error);
          },
        );
      });
    });
  };

  const handleDownLoadSnag = async () => {
    if (!formValues?.startD || !formValues?.endD) {
      Alert.alert(
        'Error',
        'Both start date and end date fields are required. Please enter the dates.',
      );
      return;
    }
    await deleteOldData();
    setDateValidationModal(false);
    setIsDataLoading(true);
    await DownloaderService.DownloadSnaggingData(
      formValues?.startD,
      formValues?.endD,
    );
    setIsDataLoading(false);

    serRender(!render);
  };

  const downLoadSnag = async () => {
    setDateValidationModal(true);
  };

  const onEditPress = async itemData => {
    let historicData = undefined;
    /*if (itemData.OnlineDataId > 0) {
            const snaggingRequestResult = await getHistoricData(itemData.OnlineDataId);
            if (snaggingRequestResult.success === false) {
                Alert.alert(
                    'Snagging Historic Data',
                    'Failed TO Download Snagging Historic Details : ' + snaggingRequestResult.errorMessage
                );
                return;
            }
            historicData = snaggingRequestResult.snagData;
        }*/
    navigation.navigate('SNAGGINGNew', {
      snaggingData: {...itemData, HistoricData: historicData},
      type: listType,
    });
  };

  async function getHistoricData(snaggingData) {
    return await SnaggingDownloader.downloadHistoricalSnagData(snaggingData);
  }

  const onDeletePress = async itemData => {
    Alert.alert('Are your sure?', 'Are you sure you want to Delete ?', [
      {
        text: 'Yes',
        onPress: async () => {
          setIsDataLoading(true);
          await SqliteHelper.deleteSnagging(itemData.Id)
            .then(async result => {
              //console.log(result);
              //await new Promise((resolve) => setTimeout(resolve, 1000));
            })
            .catch(error => {
              setError(error.toString());
            })
            .finally(() => {
              setIsDataLoading(false);
              getSnaggingListFromDatabase();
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
      getSnaggingListFromDatabase(filterData);
    } else {
      getSnaggingListFromDatabase();
    }
  };

  const filterList = filters => {
    setFilterData(filters);
    setFilterParams(filters.FilterStatus);
    getSnaggingListFromDatabase(filters);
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

    setIsDataLoading(false);

    return returnData;
  }

  const getSnaggingListFromDatabase = async filtersOffline => {
    setIsDataLoading(true);

    if (listType === Enums.SNAGGING_LIST_TYPE.ONLINE_HISTORY) {
      let dataList = [];
      let snaggingRequestResult =
        await SnaggingDownloader.downloadPastSnagDetailsForDisplay();

      if (snaggingRequestResult.success === false) {
        setIsDataLoading(false);
        Alert.alert(
          'Snagging Download Failed',
          'Failed TO Download Snagging Details : ' +
            snaggingRequestResult.errorMessage,
        );
        return;
      }
      for (
        let index = 0;
        index < snaggingRequestResult.snagData.length;
        index++
      ) {
        _data = snaggingRequestResult.snagData[index];

        const snagData = {
          Id: _data.snagId,
          ProjectID: _data.projectId,
          ProjectName: _data.projectName,
          PhaseId: _data.phaseId,
          PhaseName: _data.phaseName,
          TowerId: _data.towerId,
          TowerName: _data.towerName,
          FloorId: _data.floorId,
          FloorName: _data.floorName,
          FlatId: _data.flatId,
          FlatNo: _data.flatName,
          MasterLocationId: _data.locationId,
          MasterLocation: _data.locationDesc,
          ContractorId: _data.contractorId,
          ContractorName: _data.contractorName,
          ActivityId: _data.activityId,
          ActivityName: _data.activityName,
          RejectionReason: _data.rejectReason,
          RootCause: _data.rootCause,
          CorrectiveAction: _data.correctiveAction,
          PreventiveAction: _data.preventiveAction,
          ImagePathContractor: _data.rectificationImagePath,
          IsRejected: false,
          OnlineDataId: _data.snagId,
          RejectionSolved: '',
          EntryDate: DateTimeHelper.ConvertToUserFormat(_data.insertedOn),
          ENTRY_TYPE: Enums.SNAGGING_ENTRY_TYPE.ONLINE_HISTORY,
          CheckListData: [],
        };
        _data.lstchl.forEach(_childData => {
          let anss = 'FAIL';
          if (_childData.ans == true) {
            anss = 'PASS';
          }

          snagData.CheckListData.push({
            Id: _childData.responceId,
            MasterId: _childData.snagId,
            ActivityId: _data.activityId,
            GroupId: _childData.groupId,
            GroupName: _childData.groupName,
            ItemId: _childData.checkListId,
            ItemName: _childData.itemName,
            Answer: anss,
            Remarks: _childData.description,
            PMCDescription: _childData.pmcDescription,
            ImagePath1: _childData.attachmentFile1Path,
            ImagePath2: _childData.attachmentFile2Path,
            ImagePath3: _childData.attachmentFile3Path,
          });
        });
        dataList.push(snagData);
      }

      let filteredList = removeItemsAsPerFilter(filtersOffline, dataList);

      setIsDataLoading(false);

      setSnaggingDataList(filteredList);

      //setSnaggingDataList(dataList);

      return;
    }

    let filters = ` (ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.OFFLINE_ENTRY}'
    OR (ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND ReFixed = 1)
    OR (ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND ReFixed = 1)
    OR (ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected IN (0, 1)))`;

    let orderBy = 'ID DESC';

    if (listType === Enums.SNAGGING_LIST_TYPE.DOWNLOADED_CONTRACTOR) {
      filters = ` ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' AND NOT ReFixed = 1 `;
      orderBy = 'RootCause';
    }
    if (listType === Enums.SNAGGING_LIST_TYPE.PENDING_VERIFICATION_PMC) {
      filters = ` ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.DOWNLOADED_PMC}'  AND IsRejected NOT IN (0, 1) `;

      orderBy = 'ID DESC';
    }
    if (listType === Enums.SNAGGING_LIST_TYPE.REJECTED_CONTRACTOR) {
      filters = ` ENTRY_TYPE = '${Enums.SNAGGING_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND NOT ReFixed = 1 `;

      orderBy = 'ID DESC';
    }

    await SqliteHelper.getSnaggingList(filters, orderBy)
      .then(async data => {
        //await new Promise((resolve) => setTimeout(resolve, 1000));
        let filteredList = removeItemsAsPerFilter(filtersOffline, data);

        setSnaggingDataList(filteredList);
        //setSnaggingDataList(data);
      })
      .catch(error => {
        setError(error.toString());
      })
      .finally(() => {
        setIsDataLoading(false);
      });
  };

  useEffect(() => {
    async function getSnaggingData() {
      setIsDataLoading(true);
      await getSnaggingListFromDatabase();
      setActivityComboData(
        await SuggestionService.GetActivitySuggestionForSnagging(),
      );
      setIsDataLoading(false);
    }
    getSnaggingData();
  }, [render]);

  return [
    snaggingDataList,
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
    downLoadSnag,
    handleDate,
    formValues,
    handleEndDates,
    dateValidationModal,
    setDateValidationModal,
    handleDownLoadSnag,
    handleClear,
  ];
}
