import {
  StyleSheet,
  Text,
  View,
  Modal,
  Image,
  Alert,
  Animated,
  Dimensions,
  TextInput,
  ActivityIndicator,
  TouchableWithoutFeedback,
} from "react-native";
import { useEffect, useState, useRef, useCallback } from "react";
import GlobalStyle from "../../constants/GlobalStyle";

import PrimaryButton from "./PrimaryButton";


import * as UIHelper from "./../../utils/uiHelper.utils";
import PrimaryDropdown from "./PrimaryDropdown";
import * as SuggestionService from "./../../services/Suggestion.service";
import PrimaryDatePicker from "./PrimaryDatePicker";
import { stringInputValidator } from "../Logical_Part/Logical_part";

export default function FilterModel({
  isVisible,
  onSavePressed,
  onClosePressed,
  defaultValues,
  activityComboDataDefault = [],
  afterSelectData,
  upcomingAuditModal,
  closeModal
}) {
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [error, setError] = useState("");
  const [projectComboData, setProjectComboData] = useState([]);
  const [phaseComboData, setPhaseComboData] = useState([]);
  const [towerComboData, setTowerComboData] = useState([]);
  const [floorComboData, setFloorComboData] = useState([]);
  const [flatComboData, setFlatComboData] = useState([]);
  const [contractorComboData, setContractorComboData] = useState([]);
  const [activityComboData, setActivityComboData] = useState([]);
  const [afterSelectFilter, setAfterSelectFilterData] = useState([]);

  const [formValues, setFormValues] = useState({
    EntryDate: "",
    filterStatus: false,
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
    Floor: {
      value: {
        Id: defaultValues?.FloorId || 0,
        Name: defaultValues?.FloorName || "",
      },
      isValid: true,
    },
    Flat: {
      value: {
        Id: defaultValues?.FlatId || 0,
        Name: defaultValues?.FlatName || "",
      },
      isValid: true,
    },
    Contractor: {
      value: {
        Id: defaultValues?.ContractorId || 0,
        Name: defaultValues?.ContractorName || "",
      },
      isValid: true,
    },
    Activity: {
      value: {
        Id: defaultValues?.ActivityId || 0,
        Name: defaultValues?.ActivityName || "",
      },
      isValid: true,
    },
  });

  useEffect(() => {
    if (afterSelectData) {
      setFormValues({
        ...formValues,
        Project: {
          value: {
            Id: afterSelectData?.ProjectId || 0,
            Name: afterSelectData.ProjectName || "",
          },
          isValid: true,
        },
        Phase: {
          value: {
            Id: afterSelectData.PhaseId || 0,
            Name: afterSelectData.PhaseName || "",
          },
          isValid: true,
        },
        Tower: {
          value: {
            Id: afterSelectData.TowerId || 0,
            Name: afterSelectData.TowerName || "",
          },
          isValid: true,
        },
        Floor: {
          value: {
            Id: afterSelectData.FloorId || 0,
            Name: afterSelectData.FloorName || "",
          },
          isValid: true,
        },
        Flat: {
          value: {
            Id: afterSelectData.FlatId || 0,
            Name: afterSelectData.FlatName || "",
          },
          isValid: true,
        },
        Contractor: {
          value: {
            Id: afterSelectData.ContractorId || 0,
            Name: afterSelectData.ContractorName || "",
          },
          isValid: true,
        },
        Activity: {
          value: {
            Id: afterSelectData.ActivityId || 0,
            Name: afterSelectData.ActivityName || "",
          },
          isValid: true,
        },
        filterStatus: afterSelectData.FilterStatus || false,
      });
    }
  }, [afterSelectData]);

  const onCancelPress = () => {
    onClosePressed();
    return;
  };

  const onSavePress = async () => {
  
    if (
      (formValues.Project.value.Id !== "undefined" &&
        formValues.Project.value.Id !== 0 &&
        formValues.Project.value.Id !== "") ||
      stringInputValidator(formValues.EntryDate)
    ) {
      formValues.filterStatus = true;
    } else {
      formValues.filterStatus = false;
    }

    onSavePressed({
      ProjectId: formValues.Project.value.Id,
      ProjectName: formValues.Project.value.Name.trim(),
      PhaseId: formValues.Phase.value.Id,
      PhaseName: formValues.Phase.value.Name.trim(),
      TowerId: formValues.Tower.value.Id,
      TowerName: formValues.Tower.value.Name.trim(),
      FloorId: formValues.Floor.value.Id,
      FloorName: formValues.Floor.value.Name.trim(),
      FlatId: formValues.Flat.value.Id,
      FlatName: formValues.Flat.value.Name.trim(),
      ContractorId: formValues.Contractor.value.Id,
      ContractorName: formValues.Contractor.value.Name.trim(),
      ActivityId: formValues.Activity.value.Id,
      ActivityName: formValues.Activity.value.Name.trim(),
      FilterStatus: formValues.filterStatus,
      EntryDate: formValues.EntryDate,
    });
    setFormValues(formValues);
  };

  async function onItemSelected(inputIdentifier, enteredValue) {
    console.log(enteredValue.id, " = ", enteredValue.title);

    setFormValues((curInputs) => {
      return {
        ...curInputs,
        [inputIdentifier]: {
          value: {
            Id: enteredValue ? enteredValue.id : "",
            // Name: enteredValue ? enteredValue.title : "",
            Name: enteredValue.title,
          },
          isValid: true,
        },
      };
    });
  }

  const getInitialComboSuggestions = async () => {
    setIsDataLoading(true);
    setProjectComboData(await SuggestionService.GetProjectSuggestion());
    //setMasterLocationComboData(await SuggestionService.GetLocationSuggestion());
    setIsDataLoading(false);
  };

  const getDependingComboSuggestions = async () => {
    //setIsDataLoading(true);
    setPhaseComboData(
      await SuggestionService.GetPhaseSuggestion(formValues.Project.value.Id)
    );
    setContractorComboData(
      await SuggestionService.GetContractorSuggestion_WIR(
        formValues.Project.value.Id
      )
    );
    setTowerComboData(
      await SuggestionService.GetTowerSuggestion(
        formValues.Project.value.Id,
        formValues.Phase.value.Id
      )
    );
    setFloorComboData(
      await SuggestionService.GetFloorSuggestion(
        formValues.Project.value.Id,
        formValues.Phase.value.Id,
        formValues.Tower.value.Id
      )
    );
    setFlatComboData(
      await SuggestionService.GetFlatSuggestion(
        formValues.Project.value.Id,
        formValues.Phase.value.Id,
        formValues.Tower.value.Id,
        formValues.Floor.value.Id
      )
    );
    //setIsDataLoading(false);
  };

  // Getting Combo Box Suggestion As Per Selection
  useEffect(() => {
    getDependingComboSuggestions();
  }, [formValues]);

  async function getActivitySuggestions() {
    setActivityComboData(await SuggestionService.GetActivitySuggestionForWIR());
  }

  useEffect(() => {
    //console.log('Activities Passed : ', activityComboDataDefault.length, ' : ', activityComboDataDefault);
    if (activityComboDataDefault.length === 0) {
      getActivitySuggestions();
    } else {
      setActivityComboData(activityComboDataDefault);
    }
  }, [activityComboDataDefault]);

  async function getAsyncDetails() {
    await getInitialComboSuggestions();

    // await getDependingComboSuggestions();
  }

  // Initially Get All The Suggestions
  useEffect(() => {
    getAsyncDetails();
  }, []);

  const onDatePicked = (date) => {
    setFormValues((prevFormValues) => ({
      ...prevFormValues,
      EntryDate: date,
    }));
  };

  if (isDataLoading) {
    if (isDataLoading) {
      return (
        <View style={styles.loader}>
          <ActivityIndicator size={80} color={GlobalStyle.Colors.Accent} />
          <Text style={styles.loaderText}>Loading Data...</Text>
        </View>
      );
    }
  }

  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={{ ...styles.loaderText, color: GlobalStyle.Colors.Error }}>
          Error : {error.toString()}
        </Text>
      </View>
    );
  }
  let mainContent = (
    <View style={styles.modalView}>
      <PrimaryDropdown
        label="Project"
        data={projectComboData}
        noDataFoundText="No Projects Available"
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Project.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, "Project")}
        onClearHandler={onItemSelected.bind(this, "Project")}
        selectedText={afterSelectData?.ProjectName}
      />

      <PrimaryDropdown
        label="Phase"
        data={phaseComboData}
        noDataFoundText="Select Valid Project"
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Phase.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, "Phase")}
        onClearHandler={onItemSelected.bind(this, "Phase")}
        selectedText={afterSelectData?.PhaseName}
      />
      <PrimaryDropdown
        label="Tower"
        data={towerComboData}
        noDataFoundText="Select Valid Phase"
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Tower.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, "Tower")}
        onClearHandler={onItemSelected.bind(this, "Tower")}
        selectedText={afterSelectData?.TowerName}
      />

      <PrimaryDropdown
        label="Floor"
        data={floorComboData}
        noDataFoundText="Select Valid Phase"
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Floor.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, "Floor")}
        onClearHandler={onItemSelected.bind(this, "Floor")}
        selectedText={afterSelectData?.FloorName}
      />

      <PrimaryDropdown
        label="Flat"
        data={flatComboData}
        noDataFoundText="Select Valid Phase"
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(formValues.Flat.value)}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, "Flat")}
        onClearHandler={onItemSelected.bind(this, "Flat")}
        selectedText={afterSelectData?.FlatName}
      />

      <PrimaryDropdown
        label="Contractor"
        data={contractorComboData}
        noDataFoundText="Select Valid Project"
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(
          formValues.Contractor.value
        )}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, "Contractor")}
        onClearHandler={onItemSelected.bind(this, "Contractor")}
        selectedText={afterSelectData?.ContractorName}
      />
      <PrimaryDropdown
        label="Activity"
        data={activityComboData}
        noDataFoundText="Select Valid Contractor"
        disabled={false}
        selectedItem={UIHelper.convertToDropdownValue(
          formValues.Activity.value
        )}
        invalid={false}
        onSelectHandler={onItemSelected.bind(this, "Activity")}
        onClearHandler={onItemSelected.bind(this, "Activity")}
        selectedText={afterSelectData?.ActivityName}
      />
      <PrimaryButton
        title="Filter Data"
        buttonStyles={styles.button}
        textStyles={{
          color: GlobalStyle.Colors.Secondary,
          fontFamily: "open-sans",
        }}
        onPress={onSavePress}
      />
    </View>
  );
  

  if (upcomingAuditModal) {
    mainContent = (
      <View style={styles.modalView}>
        <View style={{ width: "100%" }}>
          <PrimaryDatePicker
            label="Select Date"
            dateMode="date"
            // disabled={freezeControls}
            defaultValue={formValues.EntryDate}
            onDatePicked={onDatePicked}
            // invalid={!formValues?.ClosureDate?.isValid}
            labelText={"Select date"}
            selectedText={afterSelectData?.EntryDate}

          />
        </View>
        <PrimaryDropdown
          label="Project"
          data={projectComboData}
          noDataFoundText="No Projects Available"
          disabled={false}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Project.value
          )}
          invalid={false}
          onSelectHandler={onItemSelected.bind(this, "Project")}
          onClearHandler={onItemSelected.bind(this, "Project")}
          selectedText={afterSelectData?.ProjectName}
        />

        <PrimaryDropdown
          label="Phase"
          data={phaseComboData}
          noDataFoundText="Select Valid Project"
          disabled={false}
          selectedItem={UIHelper.convertToDropdownValue(formValues.Phase.value)}
          invalid={false}
          onSelectHandler={onItemSelected.bind(this, "Phase")}
          onClearHandler={onItemSelected.bind(this, "Phase")}
          selectedText={afterSelectData?.PhaseName}
        />
        <PrimaryDropdown
          label="Tower"
          data={towerComboData}
          noDataFoundText="Select Valid Phase"
          disabled={false}
          selectedItem={UIHelper.convertToDropdownValue(formValues.Tower.value)}
          invalid={false}
          onSelectHandler={onItemSelected.bind(this, "Tower")}
          onClearHandler={onItemSelected.bind(this, "Tower")}
          selectedText={afterSelectData?.TowerName}
        />

        <PrimaryButton
          title="Filter Data"
          buttonStyles={styles.button}
          textStyles={{
            color: GlobalStyle.Colors.Secondary,
            fontFamily: "open-sans",
          }}
          onPress={onSavePress}
        />
      </View>
    );
  }

  return (
    <Modal
      animationType="slide"
      onRequestClose={onCancelPress}
      transparent={false}
      visible={isVisible}
    >
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.modelContainer}>{mainContent}</View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modelContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#DDD",
    paddingVertical: 30,
    paddingHorizontal: 30,
  },
  modalView: {
    backgroundColor: GlobalStyle.Colors.Secondary,
    borderRadius: 10,
    //flex: 1,
    width: "100%",
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.9,
    shadowRadius: 4,
    elevation: 5,
  },
  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    borderRadius: 10,
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: "row",
    width: "100%",
    justifyContent: "space-around",
  },
  button: {
    backgroundColor: GlobalStyle.Colors.Accent,
    marginTop: 5,
    marginBottom: 5,
    borderRadius: 3,
    width: "100%",
    alignSelf: "center",
    borderColor: GlobalStyle.Colors.Accent,
    borderWidth: 2,
  },
  buttonSecondary: {
    backgroundColor: "transparent",
  },
  buttonRed: {
    backgroundColor: "transparent",
    borderColor: GlobalStyle.Colors.Error,
  },
  buttonRedText: {
    color: GlobalStyle.Colors.Error,
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: "open-sans-bold",
    fontSize: 20,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 0,
  },
  contents: {
    flex: 1,
    alignSelf: "stretch",
  },
  box: {
    borderWidth: 0,
    flexShrink: 1,
    height: Dimensions.get("window").height,
    width: Dimensions.get("window").width - 75,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
});
