import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import usePDReviewNew from './usePDReviewsNew';
import GlobalStyle from '../../../constants/GlobalStyle';
import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import PrimaryDatePicker from '../../../components/UI/PrimaryDatePicker';
import PrimaryText from '../../../components/UI/PrimaryText';
import PrimaryInput from '../../../components/UI/PrimaryInput';
import PrimaryTimePicker from '../../../components/UI/PrimaryTimePicker';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import * as UIHelper from '../../../utils/uiHelper.utils';
import Checkbox from '../../../components/UI/Checkbox';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import {colors} from '../../../utils/theme';

const PDReviewsNew = ({route, navigation}) => {
  const [
    isDataLoading,
    error,
    projectComboData,
    status,
    formValues,

    pdName,
    pdLeaveComboData,
    attendeesComboData,
    onItemSelected,
    onDatePicked,
    onTextChanged,
    onTimeSelect,

    onUploadPress,
    handleNames,
    onTapItem,
  ] = usePDReviewNew(route, navigation);

  if (isDataLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size={80} color={GlobalStyle.Colors.Accent} />
        <Text style={styles.loaderText}>Loading Data...</Text>
      </View>
    );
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
      <Header title={'PD Review New'} />
      <ScrollView style={styles.container} nestedScrollEnabled={true}>
        <PrimaryText paddingTop={12} size_12 paddingLeft={4}>
          PD Name :{' '}
          <PrimaryText isSemiBold isColor={colors.pri}>
            {pdName}
          </PrimaryText>
        </PrimaryText>
        <PrimaryText size_12 paddingLeft={4}>
          Previous QSI :{' '}
          <PrimaryText isSemiBold isColor={colors.pri}>
            {'0.00'}
          </PrimaryText>
        </PrimaryText>
        <PrimaryDropdown
          label="Project"
          disabled={true}
          selectedText={formValues.Project.value.Name}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Project.value,
          )}
        />

        {/* <PrimaryDropdown
          label="PD Name"
          selectedText={pdName}
          disabled={true}

        /> */}

        <PrimaryDropdown
          label="Was the PD on leave for entire week?"
          data={pdLeaveComboData}
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.PDLeave.value,
          )}
          invalid={!formValues.PDLeave.isValid}
          onSelectHandler={onItemSelected.bind(this, 'PDLeave')}
          onClearHandler={onItemSelected.bind(this, 'PDLeave')}
          selectedText={formValues?.PDLeave?.value?.Name}
        />

        <PrimaryDatePicker
          label="Review Date"
          dateMode="date"
          disabled={formValues.formFreezeControls.EntryDate}
          defaultValue={formValues?.EntryDate.value}
          onDatePicked={onDatePicked}
          invalid={!formValues?.EntryDate.isValid}
          labelText={'Review Date'}
          selectedText={formValues?.EntryDate?.value}
        />
        {!formValues?.EntryDate?.isValid && (
          <PrimaryText isDanger isBold paddingLeft={8} style={{marginTop: -8}}>
            Enter Valid Date
          </PrimaryText>
        )}

        <PrimaryDropdown
          label="Review Number"
          selectedText={formValues.reviewId}
          disabled={true}
          selectedItem={UIHelper.convertToDropdownValue({
            Id: 0,
            Name: formValues.reviewId + '',
          })}
        />
        {/* <PrimaryDropdown
              label="Previous QSI"
              selectedText={"0.000"}
              disabled={true}
            /> */}
        {formValues?.reviewId < 2 && (
          <View>
            <PrimaryInput
              label="QSI CBE"
              disabled={
                formValues.reviewId > 2
                  ? true
                  : formValues.formFreezeControls.TargetQSI
              }
              customStyle={styles.inputStyles}
              invalid={!formValues.TargetQSI.isValid}
              textInputConfig={{
                placeholder: 'Enter QSI CBE',
                autoCapitalize: 'sentences',
                autoComplete: 'email',
                autoCorrect: true,
                keyboardType: 'decimal-pad',
                onChangeText: onTextChanged.bind(this, 'TargetQSI'),
                value: formValues.TargetQSI.value,
              }}
            />
            {formValues.reviewId > 2 && (
              <PrimaryText isBold paddingLeft={8}>
                You can edit QSI CBE only for first 2 weeks
              </PrimaryText>
            )}
          </View>
        )}

        <View
          style={{
            paddingLeft: 8,
            borderBottomWidth: 2,
            borderBottomColor: GlobalStyle.Colors.LightGrey,
            paddingTop: 8,
          }}>
          <PrimaryText isBold isColor={GlobalStyle.Colors.DarkGrey}>
            Review Time
          </PrimaryText>
          <View style={{flexDirection: 'row'}}>
            <PrimaryTimePicker
              disabled={formValues.formFreezeControls.StartTime}
              onTimePicked={onTimeSelect.bind(this, 'StartTime')}
              dateMode={'time'}
              label={'From'}
              timePicked={formValues?.StartTime?.time}
              invalid={!formValues?.StartTime?.isValid}
            />

            <PrimaryTimePicker
              disabled={formValues.formFreezeControls.EndTime}
              dateMode={'time'}
              label={'To'}
              onTimePicked={onTimeSelect.bind(this, 'EndTime')}
              timePicked={formValues?.EndTime?.time}
              invalid={!formValues?.EndTime?.isValid}
            />
          </View>
        </View>
        {formValues.EndTimeError && (
          <PrimaryText isSemiBold isDanger>
            {formValues.EndTimeError}
          </PrimaryText>
        )}

        <PrimaryInput
          label="Key action points to meet target QSI"
          disabled={formValues.formFreezeControls.KeyAction}
          customStyle={styles.inputStyles}
          invalid={!formValues.KeyAction.isValid}
          textInputConfig={{
            placeholder: 'Enter Points',
            autoCapitalize: 'sentences',
            autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'KeyAction'),
            value: formValues.KeyAction.value,
          }}
          multiline={true}
        />

        <PrimaryInput
          label="Fatal/Critical issues discussed and next step"
          disabled={formValues.formFreezeControls.FatalIssue}
          customStyle={styles.inputStyles}
          invalid={!formValues.FatalIssue.isValid}
          textInputConfig={{
            placeholder: 'Enter Critical Issues',
            autoCapitalize: 'sentences',
            autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'FatalIssue'),
            value: formValues.FatalIssue.value,
          }}
          multiline={true}
        />

        <PrimaryInput
          label="Progress on the action items discussed in previous meeting"
          disabled={formValues.formFreezeControls.ProgressAction}
          customStyle={styles.inputStyles}
          invalid={!formValues.ProgressAction.isValid}
          textInputConfig={{
            placeholder: 'Enter Previous action items',
            autoCapitalize: 'sentences',
            autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'ProgressAction'),
            value: formValues.ProgressAction.value,
          }}
          multiline={true}
        />

        <Checkbox
          disabled={formValues.formFreezeControls.Attendees}
          onTapItem={onTapItem}
          label={'Attendees'}
          data={attendeesComboData}
          onSelectName={handleNames}
          invalid={!formValues.Attendees.isValid}
          value={formValues.Attendees.value}
        />
        <PrimaryInput
          label="Comments/Remarks"
          disabled={formValues.formFreezeControls.Comments}
          customStyle={styles.inputStyles}
          invalid={!formValues.Comments.isValid}
          textInputConfig={{
            placeholder: 'Enter Comments',
            autoCapitalize: 'sentences',
            autoComplete: 'email',
            autoCorrect: true,
            keyboardType: 'default',
            onChangeText: onTextChanged.bind(this, 'Comments'),
            value: formValues.Comments.value,
          }}
          multiline={true}
        />

        <PrimaryButton
          title="Upload"
          buttonStyles={styles.button}
          textStyles={{
            color: GlobalStyle.Colors.Secondary,
            fontFamily: 'open-sans',
          }}
          onPress={onUploadPress}
        />
      </ScrollView>
    </SafeView>
  );
};

export default PDReviewsNew;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingVertical: 20,
  },
  container: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  button: {
    marginTop: 10,
    borderRadius: 4,
    width: '45%',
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
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    padding: 20,
  },
  inputStyles: {
    container: {
      marginTop: 8,
    },
  },
});
