import { Alert } from "react-native";
import { useState, useEffect } from "react";
import * as SuggestionService from "../../../services/Suggestion.service";
import * as DateTimeHelper from "./../../../utils/datetime.utils";
import * as NcDownloader from "../../../services/NcDownload.service";
import Enums from "../../../constants/Enums";

export default function useNCFaitAccompli(route, navigation) {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState("");

  //  Getting Data From Navigation Parameters For Edit Form And Form Type
  const routeParams = route.params;
  let defaultValues = null;
  let type = 0;
  if (routeParams) {
    defaultValues = routeParams.ncData;
    type = routeParams.type || 0;
  }

  const [formValues, setFormValues] = useState({
    Id: 0,
  });

  function onTextChanged(inputIdentifier, enteredValue) {
    setFormValues((curInputs) => {
      return {
        ...curInputs,
        [inputIdentifier]: enteredValue,
      };
    });
  }

  const onNextPress = async () => {
    // Validation
    const isIdValid = +formValues.Id > 0;
    if (!isIdValid) {
      console.log(formValues);
      Alert.alert("Invalid Id", "Enter Valid NC Id.");
      return;
    }

    console.log("Id : " + +formValues.Id);

    setIsDataLoading(true);
    // get data from online api and pass to nc new
    let dataList = [];
    let ncRequestResult = await NcDownloader.downloadNcForComply(
      +formValues.Id
    );
    
    if (ncRequestResult.success === false) {
      setIsDataLoading(false);
      Alert.alert(
        "NC Download Failed",
        "Failed TO Download Nc Details : " + ncRequestResult.errorMessage
      );
      return;
    }
    if (ncRequestResult.ncData[0].status == 6 || ncRequestResult.ncData[0].status == 3 ) {
      setIsDataLoading(false);
      Alert.alert("NC" ,"Already Closed");
      return;
    }
    console.log("nc", ncRequestResult.ncData[0].status)

    for (let index = 0; index < ncRequestResult.ncData.length; index++) {
      _data = ncRequestResult.ncData[index];
      const ncData = {
        Id: _data.ncRecordId,
        ProjectID: _data.projectId,
        ProjectName: _data.projectName + "",
        PhaseId: _data.phaseId,
        PhaseName: _data.phaseName + "",
        TowerId: _data.towerId,
        TowerName: _data.towerName + "",
        FloorId: _data.floorId,
        FloorName: _data.floorName + "",
        FlatId: _data.flatId,
        FlatNo: _data.flatName,
        MasterLocationId: 0, //,_data.locationId,
        MasterLocation: _data.locationDesc + "",
        ContractorId: _data.contractorId,
        ContractorName: _data.contractorName + "",
        ActivityId: _data.activityId,
        ActivityName: _data.activityNCName + "",
        TowerInchargeId: _data.towerInchargeId,
        TowerInchargeName: _data.towerIncharge + "",
        NCId: _data.ncId,
        NCName: _data.ncName + "",
        SeverityId: _data.severityofNCId,
        SeverityName: _data.severityNCName + "",
        NatureOfOccurrenceId: _data.occuranceId,
        NatureOfOccurrenceName: _data.occuranceName + "",
        NCComments: _data.comments,
        ClosureDate: DateTimeHelper.ConvertToUserFormat(_data.closerDate),
        InsertedOn: DateTimeHelper.ConvertToUserFormat(_data.insertedOn),
        ImagePath: _data.imagePath1,
        ImagePath2: _data.imagePath2,
        ImagePath3: _data.imagePath3,
        RootCause: _data.rootCause,
        CorrectiveAction: _data.correctiveAction,
        PreventiveAction: _data.prventiveAction,
        ImagePathContractor: _data.compliancePath1,
        ImagePathContractor2: _data.compliancePath2,
        ImagePathContractor3: _data.compliancePath3,
        OnlineDataId: _data.ncRecordId,
        ENTRY_TYPE: Enums.NC_ENTRY_TYPE.ONLINE_HISTORY,
        ONLINE_STATUS: +_data.status,
      };

      dataList.push(ncData);
    }

    setIsDataLoading(false);
    if (dataList.length == 0) {
      Alert.alert("NC Download Failed", "Nc Data for given id does not exits.");
      return;
    }
    navigation.navigate("NCNew", {
      ncData: { ...dataList[0], HistoricData: undefined },
      type: Enums.NC_LIST_TYPE.FAIT_ACCOMPLI,
    });
  };

  // Initially Get All The Suggestions
  useEffect(() => {
    // async function getAsyncDetails() {
    //     await getInitialComboSuggestions();
    //     await getDependingComboSuggestions();
    // }
    // getAsyncDetails();
  }, []);

  return [onNextPress, formValues, isDataLoading, error, onTextChanged];
}
