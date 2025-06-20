import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import useLidarNcNew from './useLidarNcNew';
import PrimaryText from '../../../components/UI/PrimaryText';
import {colors, commonStyles} from '../../../utils/theme';
import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import * as UIHelper from './../../../utils/uiHelper.utils';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import GlobalStyle from '../../../constants/GlobalStyle';

const LidarNcNew = ({route, navigation}) => {
  const [
    item,
    formValues,
    contractorComboData,
    activityComboData,
    towerInchargeComboData,
    freezeControls,
    onItemSelected,
    onNextPress,
  ] = useLidarNcNew(route, navigation);

  return (
    <View style={styles.root}>
      <SafeView>
        <Header title={'Lidar Nc New'} />
        <View style={styles.container}>
          <View
            style={[
              {
                backgroundColor: colors.white,
                padding: 8,
                marginVertical: 12,
                borderRadius: 4,
              },
              commonStyles.shadowElevation_5,
            ]}>
            <PrimaryText paddingBottom={8} isSemiBold isColor={colors.pri}>
              {item?.sectionName}
            </PrimaryText>
            <PrimaryText isSemiBold>{item?.projectName ?? '---'}</PrimaryText>

            <PrimaryText>Phase : {item?.phaseName ?? '---'}</PrimaryText>
            <PrimaryText>Tower : {item?.towerName ?? '---'}</PrimaryText>
            <PrimaryText>Floor : {item?.floorName ?? '---'}</PrimaryText>
            <PrimaryText>Flat : {item?.flatName ?? '---'}</PrimaryText>
            <PrimaryText>Location : {item?.location ?? '---'}</PrimaryText>
          </View>
          <PrimaryDropdown
            label="Contractor"
            data={contractorComboData}
            noDataFoundText="Select Valid Project"
            disabled={freezeControls}
            selectedItem={UIHelper.convertToDropdownValue(
              formValues?.Contractor?.value,
            )}
            invalid={!formValues?.Contractor?.isValid}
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
              formValues?.Activity?.value,
            )}
            invalid={!formValues?.Activity?.isValid}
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
              formValues?.TowerIncharge?.value,
            )}
            invalid={!formValues?.TowerIncharge?.isValid}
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
        </View>
      </SafeView>
    </View>
  );
};

export default LidarNcNew;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 20,
  },
  button1: {
    marginTop: 16,
    borderRadius: 3,
    width: '50%',
    alignSelf: 'center',
    marginBottom: 40,
  },
});
