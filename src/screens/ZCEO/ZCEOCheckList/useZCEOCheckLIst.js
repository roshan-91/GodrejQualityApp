import { Alert } from "react-native";
import { useState, useEffect } from "react";
import * as SqliteHelper from "../../../utils/sqlite.utils";
import * as DateTimeHelper from "../../../utils/datetime.utils";
import * as ZCEOCheckDownloader from "../../../services/ZCEOCheckDownload.service";
import * as SuggestionService from "../../../services/Suggestion.service";
import Enums from "../../../constants/Enums";
import { RouteName } from "../../../constants/RouteName";

export default function useZCEOCheckList(route, navigation) {
  const [zceocheckDataList, setZCEOCheckDataList] = useState([]);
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

    navigation.navigate(RouteName.ZCEOCheckNew, {
      zceocheckData: { ...itemData, HistoricData: historicData },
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
          await SqliteHelper.deleteZCEOCheck(itemData.Id)
            .then(async (result) => {
              //console.log(result);
              //await new Promise((resolve) => setTimeout(resolve, 1000));
            })
            .catch((error) => {
              setError(error.toString());
            })
            .finally(() => {
              setIsDataLoading(false);
              getZCEOCheckListFromDatabase();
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
      getZCEOCheckListFromDatabase(filterData);
    } else {
      getZCEOCheckListFromDatabase();
    }
  };
  const filterList = (filters) => {
    setFilterData(filters);
    setFilterParams(filters.FilterStatus);
    getZCEOCheckListFromDatabase(filters);
  };

  function removeItemsAsPerFilter(filters, mainDataList) {
    if (filters === undefined) {
      return mainDataList;
    }

    let returnData = [];
    for (let index = 0; index < mainDataList?.length; index++) {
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

  const getZCEOCheckListFromDatabase = async (filtersOffline) => {
    setIsDataLoading(true);

    if (listType === Enums.PDCHECK_LIST_TYPE.ONLINE_HISTORY) {
      let dataList = [];
      let zceoCheckRequestResult =
        await ZCEOCheckDownloader.downloadPastZCEOCheckDetailsForDisplay();
      if (zceoCheckRequestResult.success === false) {
        setIsDataLoading(false);
        Alert.alert(
          "ZCEO Check List Download Failed",
          "Failed TO Download List Details : " +
            zceoCheckRequestResult.errorMessage
        );
        return;
      }
      for (
        let index = 0;
        index < zceoCheckRequestResult.zceocheckData?.length;
        index++
      ) {
        _data = zceoCheckRequestResult.zceocheckData[index];
        const ZCEOCheckData = {
          Id: _data.auditId,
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
          ENTRY_TYPE: Enums.ZCEOCHECK_ENTRY_TYPE.ONLINE_HISTORY,
          CheckListData: [],
        };
        _data.lstchl.forEach((_childData) => {
          ZCEOCheckData.CheckListData.push({
            Id: _childData.responceId,
            MasterId: _childData.auditId,
            ActivityId: _data.activityId,
            GroupId: _childData.groupId,
            GroupName: _childData.groupName,
            ItemId: _childData.checkListId,
            ItemName: _childData.itemName,
            Answer: _childData.ans,
            Remarks: _childData.description,
            CCQHourCDescription: _childData.CCQHourCDescription, // CC Check Change Here
            ImagePath1: _childData.attachmentFile1Path,
            ImagePath2: _childData.attachmentFile2Path,
            ImagePath3: _childData.attachmentFile3Path,
          });
        });
        dataList.push(ZCEOCheckData);
      }

      let filteredList = removeItemsAsPerFilter(filtersOffline, dataList);
      setZCEOCheckDataList(filteredList);
      //setPMCheckDataList(dataList);
      setIsDataLoading(false);

      return;
    }

    let filters = ` ENTRY_TYPE = '${Enums.ZCEOCHECK_ENTRY_TYPE.OFFLINE_ENTRY}' `;
    let orderBy = "ID DESC";

    if (listType === Enums.ZCEOCHECK_LIST_TYPE.DOWNLOADED_CONTRACTOR) {
      filters = ` ENTRY_TYPE = '${Enums.ZCEOCHECK_ENTRY_TYPE.DOWNLOADED_CONTRACTOR}' `;
      orderBy = "RootCause";
    }
    if (listType === Enums.ZCEOCHECK_LIST_TYPE.PENDING_VERIFICATION_PMC) {
      filters = ` ENTRY_TYPE = '${Enums.ZCEOCHECK_ENTRY_TYPE.DOWNLOADED_PMC}' `;
      orderBy = "IsRejected";
    }
    if (listType === Enums.ZCEOCHECK_LIST_TYPE.REJECTED_CONTRACTOR) {
      filters = ` ENTRY_TYPE = '${Enums.ZCEOCHECK_ENTRY_TYPE.REJECTED_CONTRACTOR}' `;
      orderBy = "RejectionSolved";
    }
    await SqliteHelper.getZCEOCheckList(filters, orderBy)
      .then(async (data) => {
        //await new Promise((resolve) => setTimeout(resolve, 1000));
        let filteredList = removeItemsAsPerFilter(filtersOffline, data);
        setZCEOCheckDataList(filteredList);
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
    async function getZCEOCheckData() {
      setIsDataLoading(true);
      await getZCEOCheckListFromDatabase();
      setActivityComboData(
        await SuggestionService.GetActivitySuggestionForZCEOCheck()
      );
      setIsDataLoading(false);
    }
    getZCEOCheckData();
  }, []);

  return [
    zceocheckDataList,
    isDataLoading,
    error,
    onEditPress,
    onDeletePress,
    listType,
    filterList,
    activityComboData,
    filterParams,
    filterData,
    handleRefresh
  ];
}
