import { useState, useEffect } from "react";
import { Alert, Linking } from "react-native";
import { StackActions } from "@react-navigation/native";
import * as SqliteHelper from "../../../utils/sqlite.utils";
import * as SuggestionService from "../../../services/Suggestion.service";
import Enums from "../../../constants/Enums";
import { RouteName } from "../../../constants/RouteName";
import { useSelector } from "react-redux";
import { GetData } from "../../../store/LocalStorage";
import * as dateTimeUtils from "../../../utils/datetime.utils";
import DeviceInfo from 'react-native-device-info';

import { requestLocationPermission } from "../../../utils/permissions";

export default function useGeoFenceNew(route, navigation) {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState("");
  const [modalOpen , setModalOpen]= useState(false)

  //  To Store All The Combo Suggestion Data
  const [projectComboData, setProjectComboData] = useState([]);
  const [phaseComboData, setPhaseComboData] = useState([]);
  const [towerComboData, setTowerComboData] = useState([]);
  const [locationData, setLocationData] = useState("");

  //  Getting Data From Navigation Parameters For Edit Form And Form Type
  const routeParams = route.params;
  let defaultValues = null;

  let currentLocation;
  if (routeParams) {
    defaultValues = routeParams.GeoFenceData;
    currentLocation = routeParams.currentLocation;
  }

  const [formValues, setFormValues] = useState({
    Id: defaultValues?.Id || 0,
    ...defaultValues,
    Latitude: { value: defaultValues?.Latitude || "", isValid: true },
    Longitude: { value: defaultValues?.Longitude || "", isValid: true },
    Radius: { value: defaultValues?.Radius || "", isValid: true },

    Project: {
      value: {
        Id: defaultValues?.ProjectID || 0,
        Name: defaultValues?.ProjectName || "",
      },
      isValid: true,
    },
    Phase: {
      value: {
        Id: defaultValues?.PhaseId || 0,
        Name: defaultValues?.PhaseName || "",
      },
      isValid: true,
    },
    Tower: {
      value: {
        Id: defaultValues?.TowerId || 0,
        Name: defaultValues?.TowerName || "",
      },
      isValid: true,
    },
   
  });
  useEffect(() => {
    if (currentLocation) {
      setFormValues((prevFormValues) => ({
        ...prevFormValues,
        Latitude: { value: currentLocation.latitude || "", isValid: true },
        Longitude: { value: currentLocation.longitude || "", isValid: true },
        Radius: { value: currentLocation.radius || "", isValid: true },
        Location: currentLocation.location,
      }));
    }
  }, [currentLocation]);


 

  async function onItemSelected(inputIdentifier, enteredValue) {
    setFormValues((curInputs) => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: {
            Id: enteredValue ? enteredValue.id : "",
            Name: enteredValue ? enteredValue.title : "",
          },
          isValid: true,
        },
      };
    });

    // reset other inputs
    if (inputIdentifier === "Project") {
      console.log("Project So Phase Reset.");
      setFormValues((curInputs) => {
        return {
          ...curInputs,
          Phase: {
            value: {
              Id: 0,
              Name: "",
            },
            isValid: false,
          },
        };
      });
      inputIdentifier = "Phase";
    }

    if (inputIdentifier === "Phase") {
      console.log("Phase So Tower Reset.");
      setFormValues((curInputs) => {
        return {
          ...curInputs,
          Tower: {
            value: {
              Id: 0,
              Name: "",
            },
            isValid: false,
          },
        };
      });
      inputIdentifier = "Tower";
    }

    if (inputIdentifier === "Tower") {
      console.log("Tower So Floor Reset.");
      setFormValues((curInputs) => {
        return {
          ...curInputs,
          Floor: {
            value: {
              Id: 0,
              Name: "",
            },
            isValid: false,
          },
        };
      });
      inputIdentifier = "Floor";
    }
  }

  function onTextChanged(inputIdentifier, enteredValue) {
    setFormValues((curInputs) => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: enteredValue,
          isValid: true,
        },
      };
    });
  }

  const handleGetCoOrdinates = () => {
    const projectIsValid = formValues.Project.value.Name.trim().length > 1;
    const phaseIsValid = formValues.Phase.value.Name.trim().length > 1;
    const towerIsValid = formValues.Tower.value.Name.trim().length > 1;

    if (!projectIsValid || !phaseIsValid || !towerIsValid) {
      setFormValues((curInputs) => {
        return {
          ...curInputs,
          Project: {
            value: curInputs.Project.value,
            isValid: projectIsValid,
          },
          Phase: {
            value: curInputs.Phase.value,
            isValid: phaseIsValid,
          },
          Tower: {
            value: curInputs.Tower.value,
            isValid: towerIsValid,
          },
        };
      });
      return;
    }

    navigation.navigate(RouteName.MapScreen);
  };

  const handleOpenSetting = ()=>{
    if (Platform.OS === 'ios') {
      // DeviceInfo.openSettings();
    } else if (Platform.OS === 'android') {
      Linking.sendIntent("android.settings.SETTINGS");
    }
  }

  const handleSave = async () => {
  
    const GeoFenceData = {
      Id: formValues.Id,
      ProjectID: formValues.Project.value.Id,
      ProjectName: formValues.Project.value.Name,
      PhaseId: formValues.Phase.value.Id,
      PhaseName: formValues.Phase.value.Name,
      TowerId: formValues.Tower.value.Id,
      TowerName: formValues.Tower.value.Name,
      Latitude: formValues.Latitude.value,
      Longitude: formValues.Longitude.value,
      Radius: formValues.Radius.value,
      Location: formValues.Location,
   
    };

    await SqliteHelper.saveGeoFence(GeoFenceData);
    const popAction = StackActions.pop(1);
    navigation.dispatch(popAction);
    navigation.navigate(RouteName.GeoFenceList);
  };

  const getInitialComboSuggestions = async () => {
    setIsDataLoading(true);
    const hasPermission = await requestLocationPermission();

    const isLocationEnabled = await DeviceInfo.isLocationEnabled();
    console.log(isLocationEnabled)
    if(!isLocationEnabled){
      setModalOpen(true)
      return
    }
    


    const sessionData = await GetData("session");
    const _projectData = [];
    let tempData = await SuggestionService.GetProjectSuggestion();
    tempData.forEach((element) => {
      _projectData.push({
        id: element.id,
        title: element.title.trim(),
      });
    });
    setProjectComboData(_projectData);
    setFormValues((curInputs) => {
      return {
        ...curInputs,
        User: {
          Id: sessionData.UserId,
          Name: sessionData.UserName,
        },
        Date: dateTimeUtils.GetCurrentDate,
        Time: dateTimeUtils.getCurrentTime12Hr,
      };
    });




    setIsDataLoading(false);
  };

  const getDependingComboSuggestions = async () => {
    let phaseFilter = await SuggestionService?.GetPhaseSuggestion(
      formValues?.Project?.value?.Id
    );
    phaseFilter = phaseFilter.filter((data) => data.discipline == false);

    if (phaseFilter.length == 0) {
      setPhaseComboData([]);
    } else {
      setPhaseComboData(phaseFilter);
    }

    setTowerComboData(
      await SuggestionService.GetTowerSuggestion(
        formValues.Project.value.Id,
        formValues.Phase.value.Id
      )
    );
  };

  // Getting Combo Box Suggestion As Per Selection
  useEffect(() => {
    getDependingComboSuggestions();
  }, [formValues]);

  // Initially Get All The Suggestions
  useEffect(() => {
    async function getAsyncDetails() {
      await getInitialComboSuggestions();
      await getDependingComboSuggestions();
    }
    getAsyncDetails();
  }, []);

  return [
    isDataLoading,
    error,
    projectComboData,
    phaseComboData,
    towerComboData,
    locationData,
    formValues,
    onItemSelected,
    onTextChanged,
    handleGetCoOrdinates,
    handleSave, modalOpen , setModalOpen , handleOpenSetting
  ];
}
