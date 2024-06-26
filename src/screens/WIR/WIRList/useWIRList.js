import { Alert } from "react-native";
import { useState, useEffect } from "react";
import * as SqliteHelper from "./../../../utils/sqlite.utils";
import * as WirDownloader from "./../../../services/WirDownload.service";
import * as DateTimeHelper from "./../../../utils/datetime.utils";
import Enums from "./../../../constants/Enums";
import { handleError } from "../../../utils/flashMsg";

export default function useWIRList(route, navigation) {
  const [wirDataList, setWirDataList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState("");
  const [filterParams, setFilterParams] = useState("");
  const [filterData, setFilterData] = useState(""); 


  const {type } = route.params;
  const listType = type
  let title = 'WIR List'





  const onEditPress = async (itemData) => {
    let historicData = undefined;
    /*if (itemData.OnlineDataId > 0) {
            const wirRequestResult = await getHistoricData(itemData.OnlineDataId);
            if (wirRequestResult.success === false) {
                Alert.alert('WIR Historic Data', 'Failed TO Download WIR Historic Details : ' + wirRequestResult.errorMessage);
                return;
            }
            historicData = wirRequestResult.wirData;
        }*/

    navigation.navigate("WIRNew", {
      wirData: { ...itemData, HistoricData: historicData },
      type: listType,
    });
  };

  async function getHistoricData(wirId) {
    return await WirDownloader.downloadHistoricalWIRData(wirId);
  }

  const onDeletePress = async (itemData) => {
    Alert.alert("Are your sure?", "Are you sure you want to Delete ?", [
      {
        text: "Yes",
        onPress: async () => {
          setIsDataLoading(true);
          await SqliteHelper.deleteWIR(itemData.Id)
            .then(async (result) => {
              //console.log(result);
              //await new Promise((resolve) => setTimeout(resolve, 1000));
            })
            .catch((error) => {
              setError(error.toString());
            })
            .finally(() => {
              setIsDataLoading(false);
              getWIRListFromDatabase();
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
      getWIRListFromDatabase(filterData);
    }else{
      getWIRListFromDatabase();
    }
  };

  const filterList = (filters) => {
    setFilterData(filters);
    setFilterParams(filters.FilterStatus);
    getWIRListFromDatabase(filters);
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

  const getWIRListFromDatabase = async (filtersOffline) => {
    setIsDataLoading(true);
   

    if (listType === Enums.WIR_LIST_TYPE.ONLINE_HISTORY) {
      let dataList = [];

      let wirRequestResult =
        await WirDownloader.downloadPastWIRDetailsForDisplay();
      if (wirRequestResult.success === false) {
        setIsDataLoading(false);
        Alert.alert(
          "WIR Download Failed",
          "Failed TO Download Historic Details : " +
            wirRequestResult.errorMessage
        );
        return;
      }

      for (let index = 0; index < wirRequestResult.wirData.length; index++) {
        _data = wirRequestResult.wirData[index];
        if(_data.OnlineDataId == 810786 ||_data.OnlineDataId == 810785 ){
          handleError("Eroorr", _data.OnlineDataId)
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
          RejectionReason: "",
          IsRejected: false,
          OnlineDataId: _data.wirId,
          RejectionSolved: "",
          EntryDate: DateTimeHelper.ConvertToUserFormat(_data.insertedOn),
          ENTRY_TYPE: Enums.WIR_ENTRY_TYPE.ONLINE_HISTORY,
          ONLINE_STATUS: +_data.status,
          CheckListData: [],
        };
        _data.lstchl.forEach((_childData) => {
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

    let filters = ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.OFFLINE_ENTRY}' `;
    let orderBy = "ID DESC";
    title = 'Draft WIR'

    if (listType === Enums.WIR_LIST_TYPE.PENDING_VERIFICATION_PMC) {
      filters = ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.DOWNLOADED_PMC}' `;
      orderBy = "IsRejected";
      title="Pending WIR List"
    }
    if (listType === Enums.WIR_LIST_TYPE.REJECTED_CONTRACTOR) {
      filters = ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.REJECTED_CONTRACTOR}' `;
      // orderBy = "RejectionSolved";
      orderBy = "OnlineDataId DESC"
      title= 'Rejected WIR List'
    }
    if (listType === Enums.WIR_LIST_TYPE.QA_APPROVAL_PENDING) {
      filters = ` ENTRY_TYPE = '${Enums.WIR_ENTRY_TYPE.QA_APPROVAL_PENDING}' `;
      orderBy = "IsQAApproved";
      title = 'Approved WIR List'
    }

    await SqliteHelper.getWirList(filters, orderBy)
      .then(async (data) => {
   
       
        //await new Promise((resolve) => setTimeout(resolve, 1000));
        //setWirDataList(data);
        let filteredList = removeItemsAsPerFilter(filtersOffline, data); 
        setWirDataList(filteredList);

      })
      .catch((error) => {

        setError(error.toString());
      })
      .finally(() => {
        setIsDataLoading(false);
      });
  };

  useEffect(() => {
    async function getWirData() {
      await getWIRListFromDatabase();
    }
    getWirData();
  }, []);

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
    title
  ];
}
