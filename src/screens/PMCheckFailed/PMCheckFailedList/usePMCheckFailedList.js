import { Alert } from "react-native";
import { useState } from "react";
import * as SqliteHelper from "../../../utils/sqlite.utils";
import { useEffect } from "react";
import Enums from "../../../constants/Enums";
import * as PMCheckFailedDownload from "../../../services/PMCheckFailedDownload.service";
import * as SuggestionService from "../../../services/Suggestion.service";
import * as DateTimeHelper from "../../../utils/datetime.utils";

export default function usePMCheckFailedList(route, navigation) {
  const [ncDataList, setNcDataList] = useState([]);
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState("");
  const [activityComboData, setActivityComboData] = useState([]);
  const [filterParams, setFilterParams] = useState("");
  const [filterData, setFilterData] = useState("");

  const listType = route.params.type;
  

  const onEditPress = async (itemData) => {
    let historicData = undefined;
    /*if (itemData.OnlineDataId > 0) {
            const ncRequestResult = await getHistoricData(itemData.OnlineDataId);
            if (ncRequestResult.success === false) {
                Alert.alert('NC Historic Data', 'Failed TO Download NC Historic Details : ' + ncRequestResult.errorMessage);
                return;
            }
            historicData = ncRequestResult.ncData;
        }*/

    navigation.navigate("PMCheckFailedNew", {
      ncData: { ...itemData, HistoricData: historicData },
      type: listType,
    });
  };

  async function getHistoricData(ncId) {
    return await PMCheckFailedDownload.downloadHistoricalPMCheckFailData(ncId);
    return undefined;
  }

  const onAddRemarksPress = async (itemData) => {
    /*const ncRequestResult = await getHistoricData(itemData.OnlineDataId);
        if (ncRequestResult.success === false) {
            Alert.alert('NC Historic Data', 'Failed TO Download NC Historic Details : ' + ncRequestResult.errorMessage);
            return;
        }*/
    // navigation.navigate('NCRemarks', { ncData: { ...itemData, HistoricData: ncRequestResult.ncData }, type: listType });
    navigation.navigate("PMCheckFailedRemarks", {
      ncData: { ...itemData, HistoricData: undefined },
      type: listType,
    });
  };

  const onDeletePress = async (itemData) => {
    Alert.alert("Are your sure?", "Are you sure you want to Delete ?", [
      {
        text: "Yes",
        onPress: async () => {
          setIsDataLoading(true);
          await SqliteHelper.deletePmcheckFailed(itemData.Id)
            .then(async (result) => {
              //console.log(result);
              //await new Promise((resolve) => setTimeout(resolve, 1000));
            })
            .catch((error) => {
              setError(error.toString());
            })
            .finally(() => {
              setIsDataLoading(false);
              getPMCheckFailedListFromDatabase();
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
      getPMCheckFailedListFromDatabase(filterData);
    } else {
      getPMCheckFailedListFromDatabase();
    }
  };

  const filterList = (filters) => {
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

  const getPMCheckFailedListFromDatabase = async (filtersOffline) => {
    setIsDataLoading(true);

    // No History For Old Data Maintained
    // if (listType === Enums.PMCHECKFAIL_LIST_TYPE.ONLINE_HISTORY) {
    //     let dataList = [];
    //     let ncRequestResult = await PMCheckFailedDownload.();
    //     if (ncRequestResult.success === false) {
    //         setIsDataLoading(false);
    //         Alert.alert('NC Download Failed', 'Failed TO Download Historic Details : ' + ncRequestResult.errorMessage);
    //         return;
    //     }

    //     for (let index = 0; index < ncRequestResult.ncData.length; index++) {
    //         _data = ncRequestResult.ncData[index];
    //         const ncData = {
    //             Id: _data.ncRecordId,
    //             ProjectID: _data.projectId,
    //             ProjectName: _data.projectName + '',
    //             PhaseId: _data.phaseId,
    //             PhaseName: _data.phaseName + '',
    //             TowerId: _data.towerId,
    //             TowerName: _data.towerName + '',
    //             FloorId: _data.floorId,
    //             FloorName: _data.floorName + '',
    //             FlatId: _data.flatId,
    //             FlatNo: _data.flatName,
    //             MasterLocationId: 0, //,_data.locationId,
    //             MasterLocation: _data.locationDesc + '',
    //             ContractorId: _data.contractorId,
    //             ContractorName: _data.contractorName + '',
    //             ActivityId: _data.activityId,
    //             ActivityName: _data.activityNCName + '',
    //             TowerInchargeId: _data.towerInchargeId,
    //             TowerInchargeName: _data.towerIncharge + '',
    //             NCId: _data.ncId,
    //             NCName: _data.ncName + '',
    //             SeverityId: _data.severityofNCId,
    //             SeverityName: _data.severityNCName + '',
    //             NatureOfOccurrenceId: _data.occuranceId,
    //             NatureOfOccurrenceName: _data.occuranceName + '',
    //             NCComments: _data.comments,
    //             ClosureDate: DateTimeHelper.ConvertToUserFormat(_data.closerDate),
    //             InsertedOn: DateTimeHelper.ConvertToUserFormat(_data.insertedOn),
    //             ImagePath: _data.imagePath1,
    //             ImagePath2: _data.imagePath2,
    //             ImagePath3: _data.imagePath3,
    //             RootCause: _data.rootCause,
    //             CorrectiveAction: _data.correctiveAction,
    //             PreventiveAction: _data.prventiveAction,
    //             ImagePathContractor: _data.compliancePath1,
    //             ImagePathContractor2: _data.compliancePath2,
    //             ImagePathContractor3: _data.compliancePath3,
    //             OnlineDataId: _data.ncRecordId,
    //             ENTRY_TYPE: Enums.NC_ENTRY_TYPE.ONLINE_HISTORY,
    //             ONLINE_STATUS: +_data.status,
    //         };

    //         dataList.push(ncData);
    //     }

    //     let filteredList = removeItemsAsPerFilter(filtersOffline, dataList);
    //     setNcDataList(filteredList);
    //     //setNcDataList(dataList);
    //     setIsDataLoading(false);

    //     return;
    // }

    let filters = "";
    let orderBy = "OnlineDataId DESC";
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
      .then(async (data) => {
        //await new Promise((resolve) => setTimeout(resolve, 1000));
        //setNcDataList(data);
    
        let filteredList = removeItemsAsPerFilter(filtersOffline, data);
       
      
        
      

        setNcDataList(filteredList);
      })
      .catch((error) => {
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
        await SuggestionService.GetActivitySuggestionForPMCheck()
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
  ];
}
