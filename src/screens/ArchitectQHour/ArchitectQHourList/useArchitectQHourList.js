import { Alert } from "react-native";
import { useState, useEffect } from "react";
import * as SqliteHelper from "../../../utils/sqlite.utils";
import * as DateTimeHelper from "../../../utils/datetime.utils";
import * as ArchitectQHourDownload from "../../../services/ArchitectQHourDownload.service";
import * as SuggestionService from "../../../services/Suggestion.service";
import Enums from "../../../constants/Enums";

export default function useArchitectQHourList(route, navigation) {
  const [pmcheckDataList, setPMCheckDataList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState("");
  const [activityComboData, setActivityComboData] = useState([]);
  const [filterParams, setFilterParams] = useState("");
  const [filterData, setFilterData] = useState("");

  const listType = route.params.type;

  const onEditPress = async (itemData) => {
    let historicData = undefined;
    // if (itemData.OnlineDataId > 0) {
    //     const auditRequestResult = await getHistoricData(itemData.OnlineDataId);
    //     if (auditRequestResult.success === false) {
    //         Alert.alert(
    //             'Audit Historic Data',
    //             'Failed TO Download Audit Historic Details : ' + auditRequestResult.errorMessage
    //         );
    //         return;
    //     }
    //     historicData = auditRequestResult.auditData;
    // }

    navigation.navigate("ArchitectQHourNew", {
      pmcheckData: { ...itemData, HistoricData: historicData },
      type: listType,
    });
  };

  // async function getHistoricData(auditData) {
  //     return await AuditDownloader.downloadHistoricalAuditData(auditData);
  // }

  const onDeletePress = async (itemData) => {
    Alert.alert("Are your sure?", "Are you sure you want to Delete ?", [
      {
        text: "Yes",
        onPress: async () => {
          setIsDataLoading(true);
          await SqliteHelper.deleteArchitectQHour(itemData.Id)
            .then(async (result) => {
              //console.log(result);
              //await new Promise((resolve) => setTimeout(resolve, 1000));
            })
            .catch((error) => {
              setError(error.toString());
            })
            .finally(() => {
              setIsDataLoading(false);
              getArchitectQHourListFromDatabase();
            });
        },
      },
      {
        text: "No",
      },
    ]);
  };
  const handleRefresh = () => {
    if (filterData) {
      getArchitectQHourListFromDatabase(filterData);
    } else {
      getArchitectQHourListFromDatabase();
    }
  };

  const filterList = (filters) => {
    setFilterData(filters);
    setFilterParams(filters.FilterStatus);
    getArchitectQHourListFromDatabase(filters);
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

  const getArchitectQHourListFromDatabase = async (filtersOffline) => {
    setIsDataLoading(true);
    console.log(listType);
    if (listType === Enums.PMCHECK_LIST_TYPE.ONLINE_HISTORY) {
      let dataList = [];
      let pmcheckRequestResult =
        await ArchitectQHourDownload.downloadPastArchitectQHourDetailsForDisplay();
      if (pmcheckRequestResult.success === false) {
        setIsDataLoading(false);
        Alert.alert(
          "PM Check List Download Failed",
          "Failed TO Download List Details : " +
            pmcheckRequestResult.errorMessage
        );
        return;
      }
      for (
        let index = 0;
        index < pmcheckRequestResult.pmcheckData.length;
        index++
      ) {
        _data = pmcheckRequestResult.pmcheckData[index];
        const pmcheckData = {
          Id: _data.architectId,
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
          ImagePathContractor: _data.auditImgPath,
          IsRejected: false,
          OnlineDataId: _data.auditId,
          RejectionSolved: "",
          EntryDate: DateTimeHelper.ConvertToUserFormat(_data.insertedOn),
          ENTRY_TYPE: Enums.PMCHECK_ENTRY_TYPE.ONLINE_HISTORY,
          CheckListData: [],
        };
        _data.lstchl.forEach((_childData) => {
          pmcheckData.CheckListData.push({
            Id: _childData.responceId,
            MasterId: _childData.architectId,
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
        dataList.push(pmcheckData);
      }

      let filteredList = removeItemsAsPerFilter(filtersOffline, dataList);
      setPMCheckDataList(filteredList);
      //setPMCheckDataList(dataList);
      setIsDataLoading(false);

      return;
    }

    let filters = ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `;
    let orderBy = "ID DESC";

    if (listType === Enums.PMCHECK_LIST_TYPE.DOWNLOADED_CONTRACTOR) {
      filters = ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' `;
      orderBy = "RootCause";
    }
    if (listType === Enums.PMCHECK_LIST_TYPE.PENDING_VERIFICATION_PMC) {
      filters = ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.DOWNLOADED_PMC}' `;
      orderBy = "IsRejected";
    }
    if (listType === Enums.PMCHECK_LIST_TYPE.REJECTED_CONTRACTOR) {
      filters = ` ENTRY_TYPE = '${Enums.PMCHECK_ENTRY_TYPE.REJECTED_CONTRACTOR}' `;
      orderBy = "RejectionSolved";
    }
    await SqliteHelper.getArchitectQHourList(filters, orderBy)
      .then(async (data) => {
        //await new Promise((resolve) => setTimeout(resolve, 1000));
        let filteredList = removeItemsAsPerFilter(filtersOffline, data);
        setPMCheckDataList(filteredList);
        //setPMCheckDataList(data);
      })
      .catch((error) => {
        setError(error.toString());
      })
      .finally(() => {
        setIsDataLoading(false);
      });
  };

  useEffect(() => {
    async function getPMCheckData() {
      setIsDataLoading(true);
      await getArchitectQHourListFromDatabase();
      setActivityComboData(
        await SuggestionService.GetActivitySuggestionForArchitectQHour()
      );
      setIsDataLoading(false);
    }
    getPMCheckData();
  }, []);

  return [
    pmcheckDataList,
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
  ];
}
