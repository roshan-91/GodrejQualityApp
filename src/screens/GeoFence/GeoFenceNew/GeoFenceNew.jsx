import { StyleSheet, Text, View, ScrollView } from "react-native";
import React from "react";
import PrimaryDropdown from "../../../components/UI/PrimaryDropdown";
import useGeoFenceNew from "./useGeoFence";
import * as UIHelper from "../../../utils/uiHelper.utils";
import PrimaryButton from "../../../components/UI/PrimaryButton";
import GlobalStyle from "../../../constants/GlobalStyle";
import PrimaryInput from "../../../components/UI/PrimaryInput";
import SafeView from "../../../components/UI/SafeView";
import Header from "../../../components/UI/Header";
import YesNoModal from "../../../components/UI/YesNoModal";
import { RouteName } from "../../../constants/RouteName";

const GeoFenceNew = ({ route, navigation }) => {
  const [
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
    handleSave , modalOpen , setModalOpen , handleOpenSetting
  ] = useGeoFenceNew(route, navigation);

  return (
    <SafeView style={styles.root}>
      <Header title={"Geo Fence"}/>
      <ScrollView style={styles.container}>
        <PrimaryDropdown
          label="Project"
          data={projectComboData}
          noDataFoundText="No Projects Available"
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Project.value
          )}
          invalid={!formValues.Project.isValid}
          onSelectHandler={onItemSelected.bind(this, "Project")}
          onClearHandler={onItemSelected.bind(this, "Project")}
        />

        <PrimaryDropdown
          label="Phase"
          data={phaseComboData}
          noDataFoundText="Select Valid Project"
          selectedItem={UIHelper.convertToDropdownValue(formValues.Phase.value)}
          invalid={!formValues.Phase.isValid}
          onSelectHandler={onItemSelected.bind(this, "Phase")}
          onClearHandler={onItemSelected.bind(this, "Phase")}
          selectedText={formValues.Phase.value.Name}
        />

        <PrimaryDropdown
          label="Tower"
          data={towerComboData}
          noDataFoundText="Select Valid Phase"
          selectedItem={UIHelper.convertToDropdownValue(formValues.Tower.value)}
          invalid={!formValues.Tower.isValid}
          onSelectHandler={onItemSelected.bind(this, "Tower")}
          onClearHandler={onItemSelected.bind(this, "Tower")}
        />

        <PrimaryButton
          title="Get Co-Ordinates"
          buttonStyles={styles.button}
          textStyles={{
            color: GlobalStyle.Colors.Secondary,
            fontFamily: "open-sans",
          }}
          onPress={handleGetCoOrdinates}
        />

        {formValues.Latitude.value > 0 && (
          <View>
            <PrimaryInput
              label="Latitude"
              customStyle={styles.inputStyles}
              textInputConfig={{
                placeholder: "Enter Latitude",
                autoCapitalize: "sentences",

                autoCorrect: true,
                keyboardType: "default",
                onChangeText: onTextChanged.bind(this, "Latitude"),
                value: `${formValues.Latitude.value}`,
              }}
            />

            <PrimaryInput
              label="Longitude"
              customStyle={styles.inputStyles}
              textInputConfig={{
                placeholder: "Enter Longitude",
                autoCapitalize: "sentences",

                autoCorrect: true,
                keyboardType: "default",
                onChangeText: onTextChanged.bind(this, "Longitude"),
                value: `${formValues.Longitude.value}`,
              }}
            />

<PrimaryInput
              label="Radius"
              customStyle={styles.inputStyles}
              textInputConfig={{
                placeholder: "Enter Radius",
                autoCapitalize: "sentences",

                autoCorrect: true,
                keyboardType: "default",
                onChangeText: onTextChanged.bind(this, "Radius"),
                value: `${formValues.Radius.value}`,
              }}
            />
            
            <PrimaryButton
          title="Save data"
          buttonStyles={styles.button}
          textStyles={{
            color: GlobalStyle.Colors.Secondary,
            fontFamily: "open-sans",
          }}
          onPress={handleSave}
        />
          </View>

          
        )}
      </ScrollView>
      <YesNoModal
        onYesPress={handleOpenSetting}
        isVisible={modalOpen}
        closeModal={() => navigation.navigate(RouteName.Menu)}
        image={require('../../../assets/images/yes.png')}
        message={'Please turn on Location'}
      />
    </SafeView>
  );
};

export default GeoFenceNew;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingVertical: 20,
  },
  container: {
    paddingHorizontal: 20,
  },
  button: {

    marginTop: 12,
    marginBottom: 8,
    borderRadius: 8,
    width: "45%",
    alignSelf: "center",
  },
  inputStyles: {
    container: {
      marginTop: 4,
      
      
    },
    label:{
      marginTop:8,
      paddingBottom:4
    }
  },
});
