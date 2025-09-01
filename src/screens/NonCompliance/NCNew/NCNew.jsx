import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import * as UIHelper from './../../../utils/uiHelper.utils';

import GlobalStyle, {
  neoFontFamily,
  size,
} from './../../../constants/GlobalStyle';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import PrimaryInput from './../../../components/UI/PrimaryInput';
import useNCNew from './useNCNew';
import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import Header from '../../../components/UI/Header';
import SafeView from '../../../components/UI/SafeView';
import Loader from '../../../components/UI/Loader';
import LocationAlert from '../../../components/UI/Modals/LocationAlert';

export default function NCNew({route, navigation}) {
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
    towerInchargeComboData,
    handleGetLocation,
    type,
  ] = useNCNew(route, navigation);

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
    <View style={styles.root}>
      <SafeView>
        <Header title={'NC New'} />

        <ScrollView style={styles.container}>
          <PrimaryDropdown
            label="Project"
            data={projectComboData}
            noDataFoundText="No Projects Available"
            disabled={freezeControls}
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
            disabled={freezeControls}
            selectedItem={UIHelper.convertToDropdownValue(
              formValues.Phase.value,
            )}
            invalid={!formValues.Phase.isValid}
            onSelectHandler={onItemSelected.bind(this, 'Phase')}
            onClearHandler={onItemSelected.bind(this, 'Phase')}
            selectedText={formValues?.Phase?.value?.Name}
          />

          <PrimaryDropdown
            label="Tower"
            data={towerComboData}
            noDataFoundText="Select Valid Phase"
            disabled={freezeControls}
            selectedItem={UIHelper.convertToDropdownValue(
              formValues.Tower.value,
            )}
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
            selectedItem={UIHelper.convertToDropdownValue(
              formValues.Floor.value,
            )}
            invalid={!formValues.Floor.isValid}
            onSelectHandler={onItemSelected.bind(this, 'Floor')}
            onClearHandler={onItemSelected.bind(this, 'Floor')}
            selectedText={formValues?.Floor?.value?.Name}
          />

          <PrimaryDropdown
            label="Flat No / Element"
            data={flatComboData}
            noDataFoundText="Select Valid Tower"
            disabled={freezeControls}
            selectedItem={UIHelper.convertToDropdownValue(
              formValues.Flat.value,
            )}
            invalid={!formValues.Flat.isValid}
            onSelectHandler={onItemSelected.bind(this, 'Flat')}
            onClearHandler={onItemSelected.bind(this, 'Flat')}
            selectedText={formValues?.Flat?.value?.Name}
          />

          {/* <PrimaryDropdown
                    label="Master Location"
                    data={masterLocationComboData}
                    disabled={freezeControls}
                    selectedItem={UIHelper.convertToDropdownValue(formValues.MasterLocation.value)}
                    invalid={!formValues.MasterLocation.isValid}
                    onSelectHandler={onItemSelected.bind(this, 'MasterLocation')}
                    onClearHandler={onItemSelected.bind(this, 'MasterLocation')}
                /> */}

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
            // voiceText = {  onTextChanged.bind(this, "MasterLocation")}
            // voiceRecognitionIcon={true}
          />

          <PrimaryDropdown
            label="Contractor"
            data={contractorComboData}
            noDataFoundText="Select Valid Project"
            disabled={freezeControls}
            selectedItem={UIHelper.convertToDropdownValue(
              formValues.Contractor.value,
            )}
            invalid={!formValues.Contractor.isValid}
            onSelectHandler={onItemSelected.bind(this, 'Contractor')}
            onClearHandler={onItemSelected.bind(this, 'Contractor')}
            selectedText={formValues?.Contractor?.value?.Name}
          />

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
            selectedText={formValues?.Activity?.value?.Name}
          />

          <PrimaryDropdown
            label="GPL / PMC Tower In-charge"
            data={towerInchargeComboData}
            noDataFoundText="Select Valid Tower Incharge"
            disabled={freezeControls}
            selectedItem={UIHelper.convertToDropdownValue(
              formValues.TowerIncharge.value,
            )}
            invalid={!formValues.TowerIncharge.isValid}
            onSelectHandler={onItemSelected.bind(this, 'TowerIncharge')}
            onClearHandler={onItemSelected.bind(this, 'TowerIncharge')}
            selectedText={formValues?.TowerIncharge?.value?.Name}
          />

          <PrimaryButton
            title="Next"
            buttonStyles={styles.button1}
            textStyles={{
              color: GlobalStyle.Colors.Secondary,
              fontFamily: 'open-sans-bold',
            }}
            onPress={onNextPress}
          />
        </ScrollView>
      </SafeView>
      <Loader loading={isDataLoading} />
      {type == 0 && isDataLoading == false && <LocationAlert />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    // paddingVertical: 10,
  },
  container: {
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: GlobalStyle.Colors.Accent,
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 8,
    width: '50%',
    // alignSelf: 'center',
    borderRadius: 8,
  },
  button1: {
    marginTop: 16,
    borderRadius: 3,
    width: '50%',
    alignSelf: 'center',
    marginBottom: 40,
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
