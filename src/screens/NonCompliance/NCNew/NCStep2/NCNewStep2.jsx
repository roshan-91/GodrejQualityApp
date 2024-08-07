import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import * as UIHelper from "./../../../../utils/uiHelper.utils";

import useNCNewStep2 from "./useNCNewStep2";
import GlobalStyle from "./../../../../constants/GlobalStyle";
import PrimaryInput from "./../../../../components/UI/PrimaryInput";
import PrimaryButton from "../../../../components/UI/PrimaryButton";
import PrimaryDatePicker from "./../../../../components/UI/PrimaryDatePicker";
import PrimaryDropdown from "../../../../components/UI/PrimaryDropdown";
import CameraModel from "../../../../components/UI/CameraModel";
import Enums from "./../../../../constants/Enums";
import MultipleImageModel from "./../../../../components/UI/MultipleImageModel";
import NCHistoryModel from "./../../../../components/NCHistory/NCHistoryModel";
import SafeView from "../../../../components/UI/SafeView";
import Header from "../../../../components/UI/Header";
import { colors } from "../../../../utils/theme";

export default function NCNewStep2({ route, navigation }) {
  const [
    formValues,
    onTextChanged,
    onItemSelected,
    onSavePress,
    isImageModelOpen,
    setIsImageModelOpen,
    onImageSelected,
    isDataLoading,
    error,
    freezeControls,
    type,
    onContractorRemarksPress,
    NcComboData,
    severityComboData,
    natureOccurrenceComboData,
    isHistoryModelOpen,
    setIsHistoryModelOpen,
    onHistoryPress,
    historicalData,
    onFaitAccompliPress,
    onApproveRejectPress,
  ] = useNCNewStep2(route, navigation);

  let uploadButtonText = "";
  let uploadButtonIcon = "camera";
  if (freezeControls) {
    uploadButtonText = "";
    uploadButtonIcon = "ios-image-outline";
  }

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

  let buttonGroup = (
    <View style={{ flexDirection: "row", justifyContent: "space-evenly" }}>
      <PrimaryButton
        title="Save"
        buttonStyles={{ ...styles.button, ...styles.buttonSecondary }}
        textStyles={{ ...styles.buttonText, color: GlobalStyle.Colors.Accent }}
        onPress={onSavePress.bind(this, "SAVE_ONLY")}
      />
      <PrimaryButton
        title="Add New"
        buttonStyles={styles.button}
        textStyles={styles.buttonText}
        onPress={onSavePress.bind(this, "SAVE_AND_NEW")}
      />
    </View>
  );
  if (
    type === Enums.NC_LIST_TYPE.PENDING_ENTRY_CONTRACTOR ||
    type === Enums.NC_LIST_TYPE.PENDING_VERIFICATION_PMC ||
    type === Enums.NC_LIST_TYPE.REJECTED_CONTRACTOR
  ) {
    buttonGroup = (
      <>
        <View style={{ flexDirection: "row", justifyContent: "center" }}>
          <PrimaryButton
            title="Fix It"
            buttonStyles={{ ...styles.button, width: "60%", marginTop: 50 }}
            textStyles={styles.buttonText}
            onPress={onContractorRemarksPress}
          />
        </View>
      </>
    );
  }

  if (type === Enums.NC_LIST_TYPE.ONLINE_HISTORY) {
    buttonGroup = (
      <>
        <View style={{ flexDirection: "row", justifyContent: "center" }}>
          <PrimaryButton
            title="History"
            buttonStyles={{ ...styles.buttonCamera, width: "60%" }}
            textStyles={{
              ...styles.buttonText,
              fontFamily: "open-sans",
              fontSize: 18,
            }}
            iconName="documents-outline"
            onPress={onHistoryPress}
          />
          <NCHistoryModel
            isVisible={isHistoryModelOpen}
            onClosePressed={() => {
              setIsHistoryModelOpen(false);
            }}
            HistoricData={historicalData}
          />
        </View>
      </>
    );
  }

  if (type === Enums.NC_LIST_TYPE.QA_APPROVAL_PENDING) {
    buttonGroup = (
      <>
        <View style={{ flexDirection: "row", justifyContent: "center" }}>
          <PrimaryButton
            title="History"
            buttonStyles={{ ...styles.buttonCamera, width: "60%" }}
            textStyles={{
              ...styles.buttonText,
              fontFamily: "open-sans",
              fontSize: 18,
            }}
            //iconName="documents-outline"
            onPress={onHistoryPress}
          />
          <NCHistoryModel
            isVisible={isHistoryModelOpen}
            onClosePressed={() => {
              setIsHistoryModelOpen(false);
            }}
            HistoricData={historicalData}
          />
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <PrimaryButton
            title="Approve"
            buttonStyles={{ ...styles.buttonCamera, width: "45%" }}
            textStyles={{
              ...styles.buttonText,
              fontFamily: "open-sans",
              fontSize: 18,
            }}
            //iconName="documents-outline"
            onPress={onApproveRejectPress.bind(this, 1)}
          />
          <PrimaryButton
            title="Rejects"
            buttonStyles={{ ...styles.buttonCamera, width: "45%" }}
            textStyles={{
              ...styles.buttonText,
              fontFamily: "open-sans",
              fontSize: 18,
            }}
            //iconName="documents-outline"
            onPress={onApproveRejectPress.bind(this, 0)}
          />
        </View>
      </>
    );
  }

  if (type === Enums.NC_LIST_TYPE.FAIT_ACCOMPLI) {
    buttonGroup = (
      <>
        <View style={{ flexDirection: "row", justifyContent: "center" }}>
          <PrimaryButton
            title="Fait Accompli"
            buttonStyles={{ ...styles.buttonCamera, width: "60%" }}
            textStyles={{
              ...styles.buttonText,
              fontFamily: "open-sans",
              fontSize: 18,
            }}
            iconName="documents-outline"
            onPress={onFaitAccompliPress}
          />
        </View>
      </>
    );
  }


  return (
    <SafeView style={styles.root}>
      <Header title={'NC Details'}/>
      <ScrollView style={styles.container}>
        <PrimaryDropdown
          label="NC"
          data={NcComboData}
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(formValues.NC.value)}
          invalid={!formValues.NC.isValid}
          onSelectHandler={onItemSelected.bind(this, "NC")}
          onClearHandler={onItemSelected.bind(this, "NC")}
        />

        {/* <PrimaryDropdown
                    label="Severity of NC"
                    data={severityComboData}
                    disabled={freezeControls}
                    selectedItem={UIHelper.convertToDropdownValue(formValues.SeverityOfNC.value)}
                    invalid={!formValues.SeverityOfNC.isValid}
                    onSelectHandler={onItemSelected.bind(this, 'SeverityOfNC')}
                    onClearHandler={onItemSelected.bind(this, 'SeverityOfNC')}
                /> */}

        <PrimaryDropdown
          label="Nature of Occurrence"
          data={natureOccurrenceComboData}
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.NatureOfOccurrence.value
          )}
          invalid={!formValues.NatureOfOccurrence.isValid}
          onSelectHandler={onItemSelected.bind(this, "NatureOfOccurrence")}
          onClearHandler={onItemSelected.bind(this, "NatureOfOccurrence")}
        />

        <PrimaryInput
          label="NC Comments"
          disabled={freezeControls}
          customStyle={styles.inputStyles}
          invalid={!formValues.Comments.isValid}
          textInputConfig={{
            placeholder: "Enter NC Comments",
            autoCapitalize: "sentences",
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: "default",
            onChangeText: onTextChanged.bind(this, "Comments"),
            value: formValues.Comments.value,
          }}
          voiceRecognitionIcon={!freezeControls}
          voiceText={ onTextChanged.bind(this, "Comments")}

        />

        <PrimaryDatePicker
          label="Proposed date of closure"
          dateMode="date"
          disabled={freezeControls}
          defaultValue={formValues.ClosureDate.value}
          onDatePicked={onTextChanged.bind(this, "ClosureDate")}
          invalid={!formValues.ClosureDate.isValid}
          selectedText={formValues.ClosureDate.value}
        />

        {freezeControls === false && (
          <PrimaryButton
          mandatory={true}
            title={uploadButtonText}
            buttonStyles={styles.buttonCamera}
            textStyles={{
              ...styles.buttonText,
              fontFamily: "open-sans",
              fontSize: 18,
            }}
            iconName={uploadButtonIcon}
            onPress={() => {
              setIsImageModelOpen(true);
            }}
          />
        )}

        <MultipleImageModel
        mandatory={true}
          isVisible={isImageModelOpen}
          disabled={freezeControls}
          onClosePressed={() => {
            setIsImageModelOpen(false);
          }}
          defaultImages={[
            formValues.ImagePath.value,
            formValues.ImagePath2.value,
            formValues.ImagePath3.value,
          ]}
          onImageSelected={onImageSelected}
        />

        {buttonGroup}
      </ScrollView>
    </SafeView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingVertical: 20,
  },
  container: {
    paddingHorizontal: 20,
  },
  inputStyles: {
    container: {
      marginBottom: 10,
    },
    label: {
      fontSize: 14,
    },
    input: {
      fontSize: 14,
    },
  },
  button: {
    // backgroundColor: GlobalStyle.Colors.Accent,
    marginTop: 30,
    marginBottom: 20,
    borderRadius:4 ,
    width: "45%",
    alignSelf: "center",
    borderWidth:2,
    borderColor:colors.btn
   
  },
  buttonSecondary: {
    backgroundColor: "transparent",
  },
  buttonText: {
    color: GlobalStyle.Colors.Secondary,
    fontFamily: "open-sans-bold",
    fontSize: 16,
  },
  buttonCamera: {
    backgroundColor: colors.btn,
    marginTop: 6,
    borderRadius: 4,
    width: "30%",
    alignSelf: "flex-start",
  },
  loader: {
    flex: 1,
    alignContent: "center",
    justifyContent: "center",
  },
  loaderText: {
    alignContent: "center",
    textAlign: "center",
    fontFamily: "open-sans",
    fontSize: 20,
    marginTop: 20,
  },
});
