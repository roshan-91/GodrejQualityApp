import {
  ActivityIndicator,
  Dimensions,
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
import GlobalStyle, {
  fullWidth,
  neoFontFamily,
} from '../../../constants/GlobalStyle';
import PrimaryInput from '../../../components/UI/PrimaryInput';
import PrimaryText from '../../../components/UI/PrimaryText';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import {colors, commonStyles} from '../../../utils/theme';

const ViewSop = ({navigation, route}) => {
  const [
    stageComboData,
    subStageComboData,
    categoryComboData,
    formValues,
    onItemSelected,
    handleSave,
    isDataLoading,
    selectItem,
    selectCategoryItem,
  ] = useViewSop(navigation, route);
  const {width} = Dimensions.get('window');
  const itemWidth = width / 2 - 12;

  return (
    <SafeView style={styles.root}>
      <Header title={'Alchemy Qbook'} />

      {isDataLoading ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator color={colors.pri} size={32} />
          <PrimaryText isSemiBold paddingTop={16}>
            Loading data, please wait a moment...
          </PrimaryText>
        </View>
      ) : (
        <FlatList
          data={[1, 1]}
          renderItem={({item, index}) => {
            return (
              <View style={styles.container}>
                {index == 0 && (
                  <View>
                    <View
                      style={{
                        borderBottomWidth: 1.2,
                        borderBottomColor: colors.grayDark,
                      }}>
                      <PrimaryText
                        isSemiBold
                        size_16
                        paddingTop={12}
                        isColor={
                          !formValues.Stage.isValid
                            ? colors.error
                            : colors.black
                        }>
                        Select Stage{' '}
                      </PrimaryText>
                      <View style={styles.containers}>
                        {stageComboData.map(item => {
                          let selectedItem = item.selected;

                          return (
                            <TouchableOpacity
                              key={item.id}
                              style={[
                                styles.tile,
                                {
                                  backgroundColor: selectedItem
                                    ? colors.btn
                                    : colors.white,
                                },
                              ]}
                              onPress={() => selectItem(item)}>
                              <PrimaryText
                                isSemiBold
                                isColor={
                                  selectedItem ? colors.white : colors.black
                                }>
                                {item.title}
                              </PrimaryText>
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    </View>
                    {/* <PrimaryDropdown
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
                    /> */}
                    <View style={{paddingVertical: 8}} />
                    <PrimaryDropdown
                      label="Select Sub Stage"
                      data={subStageComboData}
                      noDataFoundText="Select Valid Stage"
                      selectedItem={UIHelper.convertToDropdownValue(
                        formValues.SubStage.value,
                      )}
                      invalid={!formValues.SubStage.isValid}
                      onSelectHandler={onItemSelected.bind(this, 'SubStage')}
                      onClearHandler={onItemSelected.bind(this, 'SubStage')}
                      selectedText={formValues.SubStage.value.Name}
                    />
                    <View style={{paddingVertical: 8}} />
                    <View
                      style={{
                        paddingVertical: 8,
                        borderTopWidth: 1.2,
                        borderTopColor: colors.grayDark,
                      }}
                    />
                    <PrimaryText isSemiBold size_16>
                      Select Category
                    </PrimaryText>

                    <View style={styles.containers}>
                      {categoryComboData.map(item => {
                        let selectedItem = item.selected;

                        return (
                          <TouchableOpacity
                            key={item.id}
                            style={[
                              styles.tile,
                              {
                                backgroundColor: selectedItem
                                  ? colors.btn
                                  : colors.white,
                              },
                            ]}
                            onPress={() => selectCategoryItem(item)}>
                            <PrimaryText
                              isSemiBold
                              isColor={
                                selectedItem ? colors.white : colors.black
                              }>
                              {item.title}
                            </PrimaryText>
                          </TouchableOpacity>
                        );
                      })}
                    </View>

                    {/* <PrimaryDropdown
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
                    /> */}

                    <PrimaryButton
                      title="Submit"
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
    marginTop: 18,
    marginBottom: 8,
    borderRadius: 8,
    width: '80%',
    alignSelf: 'center',
    elevation: 4,
  },
  videoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  containers: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingVertical: 8,
  },
  tile: {
    padding: 8,
    margin: 4,
    borderRadius: 4,
    minWidth: 100,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderColor: colors.btn,
    borderWidth: 1.2,
  },
});
