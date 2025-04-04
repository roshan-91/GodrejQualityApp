import {
  ActivityIndicator,
  FlatList,
  Image,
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

import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import * as UIHelper from '../../../utils/uiHelper.utils';

import SecondaryDatePicker from '../../../components/UI/SecondaryDatePicker';
import usePmDashBored from './usePmDashBored.';
import SafeView from '../../../components/UI/SafeView';

const PmDashboared = ({navigation}) => {
  const [
    pmDefectLoading,
    pmVisitLoading,
    projectComboData,
    formValues,
    regionComboData,
    onItemSelected,
    onDatePicked,
    handlePMVisit,
    pmVisitData,
    handlePMDefects,
    defectData,
  ] = usePmDashBored({
    navigation,
  });

  const renderLoader = () => (
    <View style={styles.loaderContainer}>
      <ActivityIndicator color={colors.pri} size={28} />
      <PrimaryText isCenter isSemiBold paddingTop={12}>
        Please wait, your data is loading...
      </PrimaryText>
    </View>
  );
  const noDataFound = () => (
    <View style={styles.loaderContainer}>
      <PrimaryText isCenter isSemiBold paddingTop={12}>
        No Data Found.
      </PrimaryText>
    </View>
  );

  const renderCard = ({item}) => (
    <View style={[styles.bottomCard, commonStyles.shadowElevation_2]}>
      <PrimaryText isSemiBold size_12 isColor={colors.pri}>
        {item.project}
      </PrimaryText>
      <PrimaryText isCenter isSemiBold paddingTop={8} isColor={colors.green}>
        {item.count}
      </PrimaryText>
    </View>
  );
  return (
    <SafeView style={styles.root}>
      <Header title={'PM Q-hour Analysis'} />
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

        <TouchableOpacity style={styles.btn} onPress={handlePMVisit}>
          <PrimaryText isSemiBold paddingRight={12} paddingLeft={8}>
            PM Q-Hour visit status
          </PrimaryText>
          <Image
            source={require('../../../assets/Icons/refresh1.png')}
            style={styles.img}
          />
        </TouchableOpacity>

        <View>
          {pmVisitLoading ? (
            renderLoader()
          ) : pmVisitData.length == 0 ? (
            noDataFound()
          ) : (
            <FlatList
              data={pmVisitData}
              horizontal
              renderItem={({item, index}) => {
                return (
                  <View
                    style={[styles.bottomCard, commonStyles.shadowElevation_2]}>
                    <PrimaryText isSemiBold size_12 isColor={colors.pri}>
                      {item.project}
                    </PrimaryText>

                    <PrimaryText
                      isCenter
                      isSemiBold
                      paddingTop={8}
                      isColor={colors.green}>
                      {item.count}
                    </PrimaryText>
                  </View>
                );
              }}
            />
          )}
        </View>
        <TouchableOpacity style={styles.btn} onPress={handlePMDefects}>
          <PrimaryText isSemiBold paddingRight={12} paddingLeft={8}>
            Project wise Defects
          </PrimaryText>
          <Image
            source={require('../../../assets/Icons/refresh1.png')}
            style={styles.img}
          />
        </TouchableOpacity>

        <View>
          {pmDefectLoading ? (
            renderLoader()
          ) : defectData.length == 0 ? (
            noDataFound()
          ) : (
            <FlatList
              data={defectData}
              horizontal
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderCard}
            />
          )}
        </View>
      </ScrollView>
    </SafeView>
  );
};

export default PmDashboared;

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
    padding: 8,
    // marginVertical: 4,
    backgroundColor: colors.white,
    borderRadius: 4,
    margin: 4,
    minWidth: 80,
    alignItems: 'center',
  },
  loaderContainer: {
    marginVertical: 16,
    alignSelf: 'center',
  },
});
