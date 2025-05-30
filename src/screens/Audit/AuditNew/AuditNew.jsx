import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import * as UIHelper from '../../../utils/uiHelper.utils';

import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import GlobalStyle, {neoFontFamily} from '../../../constants/GlobalStyle';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import PrimaryInput from '../../../components/UI/PrimaryInput';
import useAuditNew from './useAuditNew';
import PrimaryText from '../../../components/UI/PrimaryText';
import SingleDropDown from '../../../components/UI/SingleDropDown';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import LocationAlert from '../../../components/UI/Modals/LocationAlert';

export default function AuditNew({route, navigation}) {
  const [
    onNextPress,
    onItemSelected,
    formValues,
    projectComboData,
    phaseComboData,
    towerComboData,
    floorComboData,
    flatComboData,
    masterLocationComboData,
    contractorComboData,
    activityComboData,
    isDataLoading,
    error,
    freezeControls,
    onTextChanged,
  ] = useAuditNew(route, navigation);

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
        <Text style={{...styles.loaderText, color: GlobalStyle.Colors.Error}}>
          Error : {error.toString()}
        </Text>
      </View>
    );
  }

  return (
    <SafeView style={styles.root}>
      <Header title={'Audit New'} />
      <ScrollView style={styles.container}>
        <PrimaryDropdown
          label="Project"
          data={projectComboData}
          noDataFoundText="No Projects Available"
          disabled={true}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Project.value,
          )}
          invalid={!formValues.Project.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Project')}
          onClearHandler={onItemSelected.bind(this, 'Project')}
          selectedText={formValues?.Project?.value?.Name}
        />

        <PrimaryDropdown
          label="Phase"
          data={phaseComboData}
          noDataFoundText="Select Valid Project"
          disabled={true}
          selectedItem={UIHelper.convertToDropdownValue(formValues.Phase.value)}
          invalid={!formValues.Phase.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Phase')}
          onClearHandler={onItemSelected.bind(this, 'Phase')}
          selectedText={formValues?.Phase?.value?.Name}
        />

        <PrimaryDropdown
          label="Tower"
          data={towerComboData}
          noDataFoundText="Select Valid Phase"
          disabled={true}
          selectedItem={UIHelper.convertToDropdownValue(formValues.Tower.value)}
          invalid={!formValues.Tower.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Tower')}
          onClearHandler={onItemSelected.bind(this, 'Tower')}
          selectedText={formValues?.Tower?.value?.Name}
        />

        <PrimaryDropdown
          label="Floor"
          data={floorComboData}
          noDataFoundText="Select Valid Tower"
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(formValues.Floor.value)}
          invalid={!formValues.Floor.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Floor')}
          onClearHandler={onItemSelected.bind(this, 'Floor')}
        />

        <PrimaryDropdown
          label="Flat No / Element"
          data={flatComboData}
          noDataFoundText="Select Valid Flat"
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(formValues.Flat.value)}
          invalid={!formValues.Flat.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Flat')}
          onClearHandler={onItemSelected.bind(this, 'Flat')}
        />

        <PrimaryInput
          label="Master Location"
          disabled={freezeControls}
          customStyle={styles.inputStyles}
          invalid={!formValues.MasterLocation.isValid}
          textInputConfig={{
            placeholder: 'Enter Master Location',
            autoCapitalize: 'sentences',
            //autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'MasterLocation'),
            value: formValues.MasterLocation.value,
          }}
        />

        {formValues?.AuditPlannerTypeId == 2 && (
          <PrimaryInput
            label="Total Area (Sq.Ft)"
            disabled={freezeControls}
            customStyle={styles.inputStyles}
            invalid={!formValues.SqftArea.isValid}
            textInputConfig={{
              placeholder: 'Enter Total Area',
              autoCapitalize: 'sentences',
              //autoComplete: 'email',
              autoCorrect: true,
              keyboardType: 'decimal-pad',
              onChangeText: text => {
                if (!/^\d*\.?\d*$/.test(text)) return;
                onTextChanged('SqftArea', text);
              },

              value: formValues.SqftArea.value,
            }}
          />
        )}

        <PrimaryDropdown
          label="Activity"
          data={activityComboData}
          noDataFoundText="Select Valid Contractor"
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Activity.value,
          )}
          invalid={!formValues.Activity.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Activity')}
          onClearHandler={onItemSelected.bind(this, 'Activity')}
        />

        {/* {contractorComboData &&  contractorComboData.length == 1 ? (
          <SingleDropDown value={contractorComboData[0].title} label={"Contractor"}/>
        ) : (
          <PrimaryDropdown
            label="Contractor"
            data={contractorComboData}
            noDataFoundText="Select Valid Tower or Activity"
            disabled={freezeControls}
            selectedItem={UIHelper.convertToDropdownValue(
              formValues.Contractor.value
            )}
            invalid={!formValues.Contractor.isValid}
            onSelectHandler={onItemSelected.bind(this, "Contractor")}
            onClearHandler={onItemSelected.bind(this, "Contractor")}
          />
        )} */}
        <PrimaryDropdown
          label="Contractor"
          data={contractorComboData}
          noDataFoundText="Select Valid Tower or Activity"
          disabled={freezeControls}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Contractor.value,
          )}
          invalid={!formValues.Contractor.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Contractor')}
          onClearHandler={onItemSelected.bind(this, 'Contractor')}
        />

        <PrimaryButton
          title="Next"
          buttonStyles={styles.button}
          textStyles={{
            color: GlobalStyle.Colors.Secondary,
            fontFamily: neoFontFamily.semibold,
          }}
          onPress={onNextPress}
        />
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
  button: {
    // backgroundColor: GlobalStyle.Colors.Accent,
    marginVertical: 15,
    borderRadius: 3,
    width: '50%',
    alignSelf: 'center',
  },
  loader: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    alignContent: 'center',
    textAlign: 'center',
    fontFamily: 'open-sans',
    fontSize: 20,
    marginTop: 20,
  },
});
