import {
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import Header from '../../../components/UI/Header';
import PrimaryText from '../../../components/UI/PrimaryText';
import {colors, commonStyles} from '../../../utils/theme';
import useTop10Nc from './useTop10Nc';
import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import * as UIHelper from '../../../utils/uiHelper.utils';
import {DateTimePickerModal} from 'react-native-modal-datetime-picker';
import PrimaryDatePicker from '../../../components/UI/PrimaryDatePicker';
import SecondaryDatePicker from '../../../components/UI/SecondaryDatePicker';

const Top10Nc = ({navigation}) => {
  const [
    isDataLoading,
    projectComboData,
    formValues,
    regionComboData,
    onItemSelected,
    onDatePicked,
    handleTopNc,

    ncData,
  ] = useTop10Nc({
    navigation,
  });
  return (
    <SafeAreaView style={styles.root}>
      <Header title={'NC Analysis'} />
      <ScrollView style={styles.main}>
        <View style={styles.rowContainer}>
          <SecondaryDatePicker
            onDatePicked={e => onDatePicked('StartDate', e)}
            label={'Start Date'}
            placeholder="Enter start date"
            selectedValue={formValues?.StartDate?.value}
          />
          <SecondaryDatePicker
            onDatePicked={e => onDatePicked('EndDate', e)}
            label={'End Date'}
            placeholder="Enter end date"
            selectedValue={formValues?.EndDate?.value}
          />
        </View>
        <PrimaryDropdown
          label="Region"
          data={regionComboData}
          noDataFoundText="No Region's Available"
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Region.value,
          )}
          invalid={!formValues.Region.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Region')}
          onClearHandler={onItemSelected.bind(this, 'Region')}
        />
        <PrimaryDropdown
          label="Project"
          data={projectComboData}
          noDataFoundText="No Projects Available"
          selectedItem={UIHelper.convertToDropdownValue(
            formValues.Project.value,
          )}
          invalid={!formValues.Project.isValid}
          onSelectHandler={onItemSelected.bind(this, 'Project')}
          onClearHandler={onItemSelected.bind(this, 'Project')}
        />

        <TouchableOpacity style={styles.btn} onPress={handleTopNc}>
          <PrimaryText isSemiBold paddingRight={12} paddingLeft={8}>
            Top 10 NC
          </PrimaryText>
          <Image
            source={require('../../../assets/Icons/refresh1.png')}
            style={styles.img}
          />
        </TouchableOpacity>

        <View>
          {isDataLoading ? (
            <View style={{marginVertical: 20, alignSelf: 'center'}}>
              <ActivityIndicator color={colors.pri} size={28} />
              <PrimaryText isSemiBold paddingTop={12}>
                Please wait your data is loading...
              </PrimaryText>
            </View>
          ) : (
            <FlatList
              data={ncData}
              renderItem={({item, index}) => {
                return (
                  <View
                    style={[styles.bottomCard, commonStyles.shadowElevation_2]}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        paddingBottom: 4,
                      }}>
                      <PrimaryText isColor={colors.pri} isSemiBold>
                        {item.ncActivity}
                      </PrimaryText>
                      <PrimaryText isSemiBold>{item.count} %</PrimaryText>
                    </View>
                    <PrimaryText isSemiBold size_12>
                      {item.checklist}{' '}
                    </PrimaryText>
                  </View>
                );
              }}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Top10Nc;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  main: {
    margin: 16,
    marginBottom: 20,
  },
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  card: {
    flex: 1,
  },
  innerCard: {
    padding: 8,
    borderRadius: 4,
    backgroundColor: colors.white,

    marginTop: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  img: {
    height: 20,
    width: 20,
  },
  btn: {
    alignSelf: 'flex-end',
    alignItems: 'center',
    padding: 4,
    marginVertical: 8,
    borderRadius: 4,
    backgroundColor: colors.white,
    flexDirection: 'row',
  },
  bottomCard: {
    padding: 4,
    marginVertical: 4,
    backgroundColor: colors.white,
    borderRadius: 4,
  },
});
