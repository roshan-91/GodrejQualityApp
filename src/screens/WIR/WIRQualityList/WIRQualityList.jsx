import {
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import React from 'react';
import useWIRQualityList from './useWIRQualityList';
import SafeView from '../../../components/UI/SafeView';
import Header from '../../../components/UI/Header';
import PrimaryText from '../../../components/UI/PrimaryText';
import PrimaryDropdown from '../../../components/UI/PrimaryDropdown';
import Checkbox from '../../../components/UI/Checkbox';
import Demo from '../../../components/WIRList_Item/Demo';
import PrimaryButton from '../../../components/UI/PrimaryButton';
import {colors, commonStyles, fullHeight} from '../../../utils/theme';
import PrimaryCheckBox from '../../../components/UI/PrimaryCheckBox';

const WIRQualityList = ({route , navigation}) => {
  const [
    activitiesList,
    wirDataList,
    onItemOpen,
    onCheckBoxPress,
    handleSelectAll,
    selectAll,
    onTapCheckBox,
    onEditPress,
    handleIgonre,
    onTapSwipeIgonre,
    handleSearch
  ] = useWIRQualityList(route , navigation);
  return (
    <SafeView style={styles.root}>
      <Header title={'WIR Quality List'} />
      <ScrollView style={styles.mainContainer}>
        <View style={{flex: 1}}>
          <PrimaryText isSemiBold>
            Please note: The following WIR(s) have already been approved. You
            may choose to ignore them, or if necessary, you can reject them from
            the list below.
          </PrimaryText>
          <PrimaryText isSemiBold paddingTop={12} isRight isColor={colors.pri}>Total Count : {wirDataList.length}</PrimaryText>
          <PrimaryCheckBox
            data={activitiesList}
            onSelectActivity={() => console.log('sdlfakj')}
            onSelectName={() => console.log('sdflkj')}
            label={'Filter Activities'}
            onTapCheckBox={onTapCheckBox}
            onSearchInputChange= {handleSearch}
          />
          <TouchableOpacity
            style={[styles.selectAllContainer, commonStyles.shadowElevation_5]}
            onPress={handleSelectAll}>
            <PrimaryText isSemiBold paddingRight={12}>
              {selectAll ? 'Deselect All' : 'Select All'}
            </PrimaryText>
          
            <View style={styles.checkboxContainer} onPress={handleSelectAll}>
              {selectAll ? (
                <Image
                  source={require('../../../assets/images/check.png')}
                  style={styles.check}
                />
              ) : (
                <Image
                  source={require('../../../assets/images/empty.png')}
                  style={styles.check}
                />
              )}
            </View>
          </TouchableOpacity>
          <View style={styles.flatList}>
            {wirDataList.length> 0 ?<FlatList
              scrollEnabled={false}
              data={wirDataList}
              renderItem={({item, index}) => {
                return (
                  <View style={styles.itemContainer}>
                    <Demo
                      itemData={{item}}
                      onItemOpen={() => onItemOpen(index)}
                      onCheckBoxPress={() => onCheckBoxPress(index)}
                      onEditPress={onEditPress}
                      onTapSwipeIgonre={onTapSwipeIgonre}
                    />
                  </View>
                );
              }}
            />:<PrimaryText isSemiBold paddingTop={24} isCenter>No Data Found</PrimaryText>  }
            
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity style={styles.btn} onPress={handleIgonre}>
        <PrimaryText isWhite isSemiBold>
          Ignore Selected WIR
        </PrimaryText>
      </TouchableOpacity>
    </SafeView>
  );
};

export default WIRQualityList;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  mainContainer: {
    padding: 16,
  },
  selectAllContainer: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    marginTop: 12,
    borderWidth: 1.2,
    padding: 4,
    borderRadius: 4,
    borderColor: colors.pri,
    backgroundColor: colors.white,
  },
  checkboxContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  check: {
    height: 20,
    width: 20,
    objectFit: 'contain',
  },
  itemContainer: {
    marginTop: 12,
  },
  btn: {
    width: '90%',

    position: 'absolute',
    bottom: 12,

    padding: 8,
    alignSelf: 'center',
    borderRadius: 4,
    alignItems: 'center',

    backgroundColor: colors.pri,
  },
  flatList: {
    marginBottom: 100,
  },
});
