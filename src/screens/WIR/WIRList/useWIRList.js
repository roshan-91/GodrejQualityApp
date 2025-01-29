import {Alert} from 'react-native';
import {useState, useEffect} from 'react';
import * as SqliteHelper from './../../../utils/localStorage/sqlite.utils';
import * as WirDownloader from './../../../services/WirDownload.service';
import Enums from './../../../constants/Enums';
import {handleError} from '../../../utils/flashMsg';
import * as DateTimeHelper from '../../../utils/datetime.utils';

export default function useWIRList(route, navigation) {
  const [wirDataList, setWirDataList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState('');
  const [filterParams, setFilterParams] = useState('');
  const [filterData, setFilterData] = useState(null); // Initialize with null
  const [pageCount, setPageCount] = useState(0);
  const [flatListEndLoader, setFlatListEndLoader] = useState(false);

  const {type} = route.params;
  const listType = type;
  let title = 'WIR List';

  const onEditPress = async itemData => {
    let historicData = undefined;

    navigation.navigate('WIRNew', {
      wirData: {...itemData, HistoricData: historicData},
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
      {text: 'No'},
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
  function removeItemsAsPerFilter(filters, mainDataList) {
    if (!filters) {
      return mainDataList;
    }

    return mainDataList.filter(item => {
      return (
        (!filters.ProjectId || item.ProjectID === filters.ProjectId) &&
        (!filters.PhaseId || item.PhaseId === filters.PhaseId) &&
        (!filters.TowerId || item.TowerId === filters.TowerId) &&
        (!filters.FloorId || item.FloorId === filters.FloorId) &&
        (!filters.FlatId || item.FlatId === filters.FlatId) &&
        (!filters.ContractorId || item.ContractorId === filters.ContractorId) &&
        (!filters.ActivityId || item.ActivityId === filters.ActivityId)
      );
    });
  }

  const constructFilterString = filters => {
    const filterEntries = Object.entries(filters).filter(
      ([key, value]) => value > 0 && key !== 'FilterStatus',
    );
    if (filterEntries.length === 0) return '';

    return filterEntries
      .map(([key, value]) => `${key} = ${value}`)
      .join(' AND ');
  };

  const getWIRListFromDatabase = async filtersOffline => {
    if (wirDataList.length === 0 && pageCount === 0) {
      setIsDataLoading(true);
    }
    if (listType === Enums.WIR_LIST_TYPE.ONLINE_HISTORY) {
      let dataList = [];

      let wirRequestResult =
        await WirDownloader.downloadPastWIRDetailsForDisplay();

      console.log(wirRequestResult.wirData.length);
      if (wirRequestResult.success === false) {
        setIsDataLoading(false);
        Alert.alert(
          'WIR Download Failed',
          'Failed TO Download Historic Details : ' +
            wirRequestResult.errorMessage,
        );
        return;
      }

      for (let index = 0; index < wirRequestResult.wirData.length; index++) {
        _data = wirRequestResult.wirData[index];

        if (_data?.OnlineDataId == 810786 || _data?.OnlineDataId == 810785) {
          handleError('Error', _data.OnlineDataId);
        }

        const wirData = {
          Id: _data.wirId,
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
          TowerInchargeId: _data.towerInchargeId,
          TowerInchargeName: _data.towerIncharge,
          RejectionReason: '',
          IsRejected: false,
          OnlineDataId: _data.wirId,
          RejectionSolved: '',
          EntryDate: DateTimeHelper.ConvertToUserFormat(_data.insertedOn),
          ENTRY_TYPE: Enums.WIR_ENTRY_TYPE.ONLINE_HISTORY,
          ONLINE_STATUS: +_data.status,
          CheckListData: [],
        };

        _data.lstchl.forEach(_childData => {
          wirData.CheckListData.push({
            Id: _childData.responceId,
            MasterId: _childData.wirId,
            ActivityId: _data.activityId,
            GroupId: _childData.groupId,
            GroupName: _childData.groupName,
            ItemId: _childData.checkListId,
            ItemName: _childData.itemName,
            Answer: _childData.ans,
            Remarks: _childData.description,
            PMCDescription: _childData.pmcDescription,
            ImagePath1: _childData.attachmentFile1Path,
            ImagePath2: _childData.attachmentFile2Path,
            ImagePath3: _childData.attachmentFile3Path,
          });
        });

        dataList.push(wirData);
      }

      let filteredList = removeItemsAsPerFilter(filtersOffline, dataList);

      setWirDataList(filteredList);
      setIsDataLoading(false);

      return;
    }

    let filters = '';
    let orderBy = 'ID DESC';

    switch (listType) {
      case Enums.WIR_LIST_TYPE.OFFLINE_ENTRY:
        filters = `(
        ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.OFFLINE_ENTRY}' 
        OR (ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}' AND RejectionSolved = 1)
        OR (ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}' AND IsRejected IN (0, 1))
        OR (ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_SQH}' AND IsRejected IN (0, 1,-2))
    )`;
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

    // filters = `(ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_SQH}'AND IsRejected IN (0, 1))`;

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
        filtersOffline,
      );

      // Remove duplicates
      const uniqueData = [
        ...new Map(
          [...wirDataList, ...data].map(item => [item.Id, item]),
        ).values(),
      ];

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
    setFlatListEndLoader,
  ];
}
