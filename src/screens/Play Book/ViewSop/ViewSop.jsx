import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';

import useViewSop from './useViewSop';
import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import * as UIHelper from '../../../utils/uiHelper.utils';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import GlobalStyle, {fullWidth} from '../../../constants/GlobalStyle';
import PrimaryInput from '../../../components/UI/PrimaryInput';
import PrimaryText from '../../../components/UI/PrimaryText';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';

const ViewSop = ({navigation, route}) => {
  const [
    stageComboData,
    subStageComboData,
    categoryComboData,
    formValues,
    onItemSelected,
    handleSave,
    isDataLoading,
  ] = useViewSop(navigation, route);

  return (
    <SafeView style={styles.root}>
      <Header title={'Playbook'} />

      {isDataLoading ? (
        <PrimaryText>Data is Loading</PrimaryText>
      ) : (
        <FlatList
          data={[1, 1]}
          renderItem={({item, index}) => {
            return (
              <View style={styles.container}>
                {index == 0 && (
                  <View>
                    <PrimaryDropdown
                      label="Stage"
                      data={stageComboData}
                      noDataFoundText="No Stages Available"
                      selectedItem={UIHelper.convertToDropdownValue(
                        formValues.Stage.value,
                      )}
                      invalid={!formValues.Stage.isValid}
                      onSelectHandler={onItemSelected.bind(this, 'Stage')}
                      onClearHandler={onItemSelected.bind(this, 'Stage')}
                      // selectedText={formValues.Stage.value.Name}
                    />

                    <PrimaryDropdown
                      label="SubStage"
                      data={subStageComboData}
                      noDataFoundText="Select Valid Project"
                      selectedItem={UIHelper.convertToDropdownValue(
                        formValues.SubStage.value,
                      )}
                      invalid={!formValues.SubStage.isValid}
                      onSelectHandler={onItemSelected.bind(this, 'SubStage')}
                      onClearHandler={onItemSelected.bind(this, 'SubStage')}
                      // selectedText={formValues.SubStage.value.Name}
                    />

                    <PrimaryDropdown
                      label="Category"
                      data={categoryComboData}
                      noDataFoundText="Select Valid Phase"
                      selectedItem={UIHelper.convertToDropdownValue(
                        formValues.Category.value,
                      )}
                      invalid={!formValues.Category.isValid}
                      onSelectHandler={onItemSelected.bind(this, 'Category')}
                      onClearHandler={onItemSelected.bind(this, 'Category')}
                      // selectedText={formValues.Category.value.Name}
                    />

                    <PrimaryButton
                      title="Next"
                      buttonStyles={styles.button}
                      textStyles={{
                        color: GlobalStyle.Colors.Secondary,
                        fontFamily: 'open-sans',
                      }}
                      onPress={handleSave}
                    />
                  </View>
                )}
              </View>
            );
          }}
        />
      )}
    </SafeView>
  );
};

export default ViewSop;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingVertical: 20,
  },
  container: {
    paddingHorizontal: 20,
  },
  button: {
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 8,
    width: '45%',
    alignSelf: 'center',
  },
  videoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
});
